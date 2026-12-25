import * as THREE from 'three';
import { Effects } from './Effects';
import { Enemy } from './Enemy';
import { AudioSystem } from './Audio';
import { WEAPON } from './constants';
import { DEFAULT_WEAPON, WeaponDef, WEAPON_UPGRADE } from './Weapons';
import { FieldProp } from './FieldProps';

export interface HitInfo {
  enemy: Enemy | null;
  /** M3:命中的场景道具(能量桶/补给舱),与 enemy 互斥。 */
  prop: FieldProp | null;
  point: THREE.Vector3;
  damageMul: number;
  head: boolean;
}

/** 步枪:属性由 WeaponDef 驱动,支持多弹丸(霰弹)。 */
export class Weapon {
  readonly gun = new THREE.Group();
  def: WeaponDef = DEFAULT_WEAPON;
  ammo: number = DEFAULT_WEAPON.magSize;
  reloading = false;
  recoilPitch = 0;
  recoilYaw = 0;
  /** 无限弹药(护盾期间),由 Game 每帧设置。 */
  infiniteAmmo = false;
  /** A1 抽卡 buff:射速/换弹倍率,由 Game 设置。 */
  fireRateMul = 1;
  reloadMul = 1;
  /** M4:相位猎手激活期间弹道染青色,由 Game 每帧设置。 */
  phaseTint = false;
  /** M4:最近一次开火的特殊弹类型(Game 据此结算连锁/爆炸)。 */
  lastShotSpecial: 'none' | 'surge' | 'meltdown' = 'none';

  private shotCount = 0;

  private reloadTimer = 0;
  private cooldown = 0;
  private kick = 0;
  private flashTime = 0;
  private bloom = 0;
  private extras: Record<string, THREE.Group> = {};

  private muzzle: THREE.Object3D;
  private flash: THREE.Mesh;
  private flashMat: THREE.MeshBasicMaterial;
  private flashLight: THREE.PointLight;
  private cellMat: THREE.MeshBasicMaterial;
  private bodyMesh: THREE.Mesh;
  private barrelMesh: THREE.Mesh;
  private cellMesh: THREE.Mesh;
  private raycaster = new THREE.Raycaster();
  private collidables: THREE.Object3D[] = [];
  private effects: Effects;
  private audio: AudioSystem;

  private disposables: (THREE.BufferGeometry | THREE.Material)[] = [];

  constructor(camera: THREE.Camera, effects: Effects, audio: AudioSystem) {
    this.effects = effects;
    this.audio = audio;

    const bodyGeo = new THREE.BoxGeometry(0.09, 0.12, 0.55);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x222831,
      roughness: 0.4,
      metalness: 0.8,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.set(0, 0, -0.1);
    this.gun.add(body);
    this.bodyMesh = body;
    this.disposables.push(bodyGeo, bodyMat);

    const barrelGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.4, 8);
    const barrelMat = new THREE.MeshStandardMaterial({
      color: 0x3a4452,
      roughness: 0.3,
      metalness: 0.9,
    });
    const barrel = new THREE.Mesh(barrelGeo, barrelMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.02, -0.5);
    this.gun.add(barrel);
    this.barrelMesh = barrel;
    this.disposables.push(barrelGeo, barrelMat);

    const cellGeo = new THREE.BoxGeometry(0.06, 0.09, 0.14);
    this.cellMat = new THREE.MeshBasicMaterial({ color: this.def.color });
    const cell = new THREE.Mesh(cellGeo, this.cellMat);
    cell.position.set(0, -0.08, -0.05);
    this.gun.add(cell);
    this.cellMesh = cell;
    this.disposables.push(cellGeo, this.cellMat);

    const gripGeo = new THREE.BoxGeometry(0.05, 0.15, 0.07);
    const gripMat = new THREE.MeshStandardMaterial({
      color: 0x1a1f28,
      roughness: 0.8,
      metalness: 0.3,
    });
    const grip = new THREE.Mesh(gripGeo, gripMat);
    grip.position.set(0, -0.13, 0.12);
    grip.rotation.x = 0.3;
    this.gun.add(grip);
    this.disposables.push(gripGeo, gripMat);

    this.buildExtras(gripMat, barrelMat);

    this.muzzle = new THREE.Object3D();
    this.muzzle.position.set(0, 0.02, -0.72);
    this.gun.add(this.muzzle);

    const flashGeo = new THREE.IcosahedronGeometry(0.08, 0);
    this.flashMat = new THREE.MeshBasicMaterial({
      color: 0xffe0a0,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.flash = new THREE.Mesh(flashGeo, this.flashMat);
    this.flash.position.copy(this.muzzle.position);
    this.flash.visible = false;
    this.gun.add(this.flash);
    this.disposables.push(flashGeo, this.flashMat);

    this.flashLight = new THREE.PointLight(0xffcc88, 0, 12, 2);
    this.flashLight.position.copy(this.muzzle.position);
    this.gun.add(this.flashLight);

    this.gun.position.set(0.28, -0.24, -0.55);
    camera.add(this.gun);
    this.applyModel();
  }

  setCollidables(collidables: THREE.Object3D[]): void {
    this.collidables = collidables;
  }

  private baseDef: WeaponDef = DEFAULT_WEAPON;
  private level = 0;

  setDefinition(def: WeaponDef): void {
    this.baseDef = def;
    this.level = 0;
    this.cellMat.color.setHex(def.color);
    this.applyModel();
    this.applyLevel();
    this.reset();
  }

  /** 切换武器强化等级(保留当前弹药,弹匣变大时不补弹)。 */
  setLevel(level: number): void {
    this.level = Math.max(0, Math.min(level, WEAPON_UPGRADE.maxLevel));
    this.applyLevel();
    this.ammo = Math.min(this.ammo, this.def.magSize);
  }

  private applyLevel(): void {
    const b = this.baseDef;
    const L = this.level;
    this.def = {
      ...b,
      damage: Math.round(b.damage * (1 + WEAPON_UPGRADE.damagePerLevel * L)),
      fireInterval: b.fireInterval * (1 - WEAPON_UPGRADE.ratePerLevel * L),
      magSize: b.magSize + WEAPON_UPGRADE.magPerLevel * L,
      reloadTime: b.reloadTime * (1 - WEAPON_UPGRADE.reloadPerLevel * L),
    };
  }

  /** 按武器类型切换外观部件并调整枪身比例,让不同武器 silhouette 明显不同。 */
  private applyModel(): void {
    this.bodyMesh.scale.set(1, 1, 1);
    this.barrelMesh.scale.set(1, 1, 1);
    this.cellMesh.scale.set(1, 1, 1);
    this.barrelMesh.position.set(0, 0.02, -0.5);
    this.barrelMesh.visible = this.def.id !== 'shotgun';

    for (const id of Object.keys(this.extras)) {
      this.extras[id].visible = id === this.def.id;
    }

    switch (this.def.id) {
      case 'smg':
        this.bodyMesh.scale.set(0.8, 0.85, 0.68);
        this.barrelMesh.scale.set(0.8, 0.55, 0.8);
        this.barrelMesh.position.z = -0.42;
        break;
      case 'shotgun':
        this.bodyMesh.scale.set(1.3, 1.2, 1.0);
        break;
      case 'sniper':
        this.bodyMesh.scale.set(0.85, 0.95, 1.25);
        this.barrelMesh.scale.set(0.6, 1.9, 0.6);
        this.barrelMesh.position.z = -0.66;
        this.cellMesh.scale.set(0.8, 0.8, 1.3);
        break;
      case 'plasma':
        this.bodyMesh.scale.set(1.05, 1, 1.05);
        this.cellMesh.scale.set(1.5, 1.5, 1.5);
        break;
      default:
        break;
    }
  }

  /** 为每类武器构建专属外观件(导轨/枪托/扩容弹匣/双管/泵动木托/瞄准镜/能量环)。 */
  private buildExtras(dark: THREE.Material, metal: THREE.Material): void {
    const wood = new THREE.MeshStandardMaterial({
      color: 0x8a5a2b,
      roughness: 0.7,
      metalness: 0.2,
    });
    this.disposables.push(wood);

    const rifle = new THREE.Group();
    this.addBox(rifle, dark, 0.05, 0.035, 0.34, 0, 0.085, -0.12);
    this.addBox(rifle, dark, 0.07, 0.11, 0.2, 0, -0.02, 0.26);
    this.extras.rifle = rifle;

    const smg = new THREE.Group();
    this.addBox(smg, dark, 0.05, 0.18, 0.09, 0, -0.16, -0.16, 0.18);
    this.addBox(smg, metal, 0.05, 0.05, 0.18, 0, -0.06, -0.36);
    this.extras.smg = smg;

    const shotgun = new THREE.Group();
    this.addCyl(shotgun, metal, 0.02, 0.55, -0.035, 0.02, -0.5);
    this.addCyl(shotgun, metal, 0.02, 0.55, 0.035, 0.02, -0.5);
    this.addBox(shotgun, wood, 0.1, 0.07, 0.24, 0, -0.04, -0.42);
    this.addBox(shotgun, wood, 0.07, 0.1, 0.22, 0, -0.03, 0.25);
    this.extras.shotgun = shotgun;

    const sniper = new THREE.Group();
    this.addCyl(sniper, dark, 0.035, 0.26, 0, 0.12, -0.16);
    this.addBox(sniper, dark, 0.03, 0.06, 0.04, 0, 0.075, -0.08);
    this.addBox(sniper, dark, 0.03, 0.06, 0.04, 0, 0.075, -0.24);
    this.addCyl(sniper, metal, 0.032, 0.1, 0, 0.02, -0.95);
    this.extras.sniper = sniper;

    const plasma = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(0.06, 0.015, 8, 20);
    this.disposables.push(ringGeo);
    for (const z of [-0.36, -0.46]) {
      const ring = new THREE.Mesh(ringGeo, this.cellMat);
      ring.position.set(0, 0.02, z);
      plasma.add(ring);
    }
    this.extras.plasma = plasma;

    for (const g of Object.values(this.extras)) this.gun.add(g);
  }

  private addBox(
    parent: THREE.Object3D,
    mat: THREE.Material,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    rotX = 0
  ): void {
    const geo = new THREE.BoxGeometry(w, h, d);
    this.disposables.push(geo);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.x = rotX;
    parent.add(mesh);
  }

  private addCyl(
    parent: THREE.Object3D,
    mat: THREE.Material,
    radius: number,
    length: number,
    x: number,
    y: number,
    z: number
  ): void {
    const geo = new THREE.CylinderGeometry(radius, radius, length, 10);
    this.disposables.push(geo);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, z);
    parent.add(mesh);
  }

  get reloadingProgress(): number {
    if (!this.reloading) return 0;
    return 1 - this.reloadTimer / this.def.reloadTime;
  }

  startReload(): void {
    if (this.reloading || this.ammo >= this.def.magSize) return;
    this.reloading = true;
    this.reloadTimer = this.def.reloadTime * this.reloadMul;
    this.audio.reload();
  }

  /** 射击一次;返回所有弹丸的命中信息,无法射击时返回 null。 */
  tryShoot(
    camera: THREE.Camera,
    enemyRoots: THREE.Object3D[],
    moving: boolean
  ): HitInfo[] | null {
    if (this.reloading || this.cooldown > 0) return null;
    if (!this.infiniteAmmo) {
      if (this.ammo <= 0) {
        if (!this.reloading) this.audio.empty();
        this.startReload();
        return null;
      }
      this.ammo--;
    }
    this.bloom = Math.min(0.06, this.bloom + (this.def.bloom ?? 0));
    this.cooldown = this.def.fireInterval * this.fireRateMul;

    // M4:武器进化节点 — 满足等级后周期性装填特殊弹
    this.shotCount++;
    this.lastShotSpecial = 'none';
    const evolve = this.baseDef.evolve;
    if (evolve && this.level >= evolve.level) {
      if (this.def.id === 'rifle' && this.shotCount % 4 === 0) {
        this.lastShotSpecial = 'surge';
      } else if (this.def.id === 'shotgun' && this.shotCount % 3 === 0) {
        this.lastShotSpecial = 'meltdown';
      }
    }
    this.recoilPitch = Math.min(
      this.recoilPitch + this.def.recoil,
      this.def.recoil * 4.5
    );
    this.recoilYaw += (Math.random() - 0.5) * this.def.recoil * 0.6;
    this.kick = 1;
    this.flashTime = 0.045;
    this.flash.visible = true;
    this.flash.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      0
    );
    // M1:枪口焰按武器放大,颜色向武器能量色偏移
    const flashScale =
      this.def.id === 'shotgun'
        ? 1.7
        : this.def.id === 'sniper'
          ? 1.8
          : this.def.id === 'smg'
            ? 0.75
            : this.def.id === 'plasma'
              ? 1.25
              : 1.05;
    this.flash.scale.setScalar(
      (0.8 + Math.random() * 0.6) * flashScale
    );
    this.flashMat.color
      .setHex(this.def.color)
      .lerp(new THREE.Color(0xffe9c0), 0.45);
    // M4:熔毁弹的枪口焰偏深橙且更大,一眼可辨
    if (this.lastShotSpecial === 'meltdown') {
      this.flashMat.color.setHex(0xff6a2a);
      this.flash.scale.multiplyScalar(1.6);
    }
    this.flashLight.intensity = 8 + flashScale * 4;
    this.audio.shoot(this.def.id);

    camera.updateMatrixWorld();
    const camPos = camera.getWorldPosition(new THREE.Vector3());
    const muzzleWorld = this.muzzle.getWorldPosition(new THREE.Vector3());

    // M1:曳光参数按武器区分(颜色/粗细/存续)
    // M4:surge 特殊弹更粗更长;相位激活期间全部弹道染青
    let tracerColor = this.def.color;
    let tracerRadius =
      this.def.id === 'plasma' ? 0.026 : this.def.id === 'sniper' ? 0.014 : 0.02;
    let tracerLife = this.def.id === 'sniper' ? 0.11 : 0.085;
    if (this.lastShotSpecial === 'surge') {
      tracerColor = 0x9fd8ff;
      tracerRadius = 0.034;
      tracerLife = 0.13;
    } else if (this.phaseTint) {
      tracerColor = 0x7df3ff;
    }

    // M1:步枪类武器抛壳 — 枪身右下侧抛出,不经过视野中心
    if (
      this.def.id === 'rifle' ||
      this.def.id === 'smg' ||
      this.def.id === 'sniper'
    ) {
      const fwd = camera.getWorldDirection(new THREE.Vector3());
      const right = new THREE.Vector3()
        .crossVectors(fwd, camera.up)
        .normalize();
      const eject = camPos
        .clone()
        .addScaledVector(right, 0.42)
        .addScaledVector(fwd, 0.18);
      eject.y -= 0.3;
      this.effects.addShell(eject, right.x, right.z);
    }

    const hits: HitInfo[] = [];
    const baseSpread =
      this.def.spread +
      (moving ? WEAPON.moveSpread * this.def.moveSpreadMul : 0) +
      this.recoilPitch * 0.35 +
      this.bloom;

    for (let p = 0; p < this.def.pellets; p++) {
      const dir = camera.getWorldDirection(new THREE.Vector3());
      const right = new THREE.Vector3()
        .crossVectors(dir, camera.up)
        .normalize();
      const up = new THREE.Vector3().crossVectors(right, dir).normalize();
      dir
        .addScaledVector(right, (Math.random() * 2 - 1) * baseSpread)
        .addScaledVector(up, (Math.random() * 2 - 1) * baseSpread)
        .normalize();

      this.raycaster.set(camPos, dir);
      this.raycaster.far = 120;
      const intersections = this.raycaster.intersectObjects(
        [...enemyRoots, ...this.collidables],
        true
      );

      let endPoint = this.raycaster.ray.at(100, new THREE.Vector3());
      // M4:surge 特殊弹固定贯穿 3 名敌人
      const pierce =
        this.lastShotSpecial === 'surge' ? 3 : this.def.pierce ?? 1;
      let pierced = 0;

      for (const isect of intersections) {
        const enemy = this.findEnemy(isect.object);
        if (!enemy) {
          endPoint = isect.point.clone();
          // M3:场景道具也可被子弹命中(能量桶可打爆,补给舱挡弹)
          const prop = this.findProp(isect.object);
          if (prop && prop.alive) {
            this.effects.addSparks(endPoint, 0xffaa55, 5);
            hits.push({ enemy: null, prop, point: endPoint, damageMul: 1, head: false });
            if (++pierced >= pierce) break;
            continue;
          }
          this.effects.addSparks(endPoint, 0xffcc88, 4);
          break;
        }
        endPoint = isect.point.clone();
        this.effects.addSparks(endPoint, 0x66eeff, 6);
        hits.push({
          enemy,
          prop: null,
          point: endPoint,
          damageMul: this.falloffMul(camPos.distanceTo(endPoint)),
          head: isect.object.userData.head === true,
        });
        if (++pierced >= pierce) break;
      }

      this.effects.addTracer(
        muzzleWorld,
        endPoint,
        tracerColor,
        tracerRadius,
        tracerLife
      );
    }

    return hits;
  }

  private falloffMul(dist: number): number {
    const f = this.def.falloff;
    if (!f || dist <= f.start) return 1;
    if (dist >= f.end) return f.min;
    return 1 + ((f.min - 1) * (dist - f.start)) / (f.end - f.start);
  }

  update(dt: number, moving: boolean, bobPhase: number): void {
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.bloom = Math.max(0, this.bloom - this.bloom * 5 * dt - 0.002 * dt);

    if (this.reloading) {
      this.reloadTimer -= dt;
      if (this.reloadTimer <= 0) {
        this.reloading = false;
        this.ammo = this.def.magSize;
      }
    }

    this.recoilPitch = Math.max(0, this.recoilPitch - this.recoilPitch * 9 * dt);
    this.recoilYaw =
      Math.max(0, Math.abs(this.recoilYaw) - 0.02 * dt) *
      Math.sign(this.recoilYaw);

    this.kick = Math.max(0, this.kick - dt * 6);

    if (this.flashTime > 0) {
      this.flashTime -= dt;
      if (this.flashTime <= 0) {
        this.flash.visible = false;
        this.flashLight.intensity = 0;
      }
    }

    const bobY = moving ? Math.sin(bobPhase * 2) * 0.012 : 0;
    const bobX = moving ? Math.cos(bobPhase) * 0.008 : 0;
    const reloadDip = Math.sin(this.reloadingProgress * Math.PI) * 0.55;

    this.gun.position.set(
      0.28 + bobX,
      -0.24 + bobY - reloadDip * 0.12,
      -0.55 + this.kick * 0.07
    );
    this.gun.rotation.x = this.kick * 0.06 - reloadDip;
    this.gun.rotation.z = moving ? Math.sin(bobPhase) * 0.01 : 0;
  }

  /** M4:当前是否已达成进化节点(商店/ HUD 展示用)。 */
  get evolved(): boolean {
    const e = this.baseDef.evolve;
    return !!e && this.level >= e.level;
  }

  reset(): void {
    this.ammo = this.def.magSize;
    this.reloading = false;
    this.reloadTimer = 0;
    this.cooldown = 0;
    this.bloom = 0;
    this.shotCount = 0;
    this.lastShotSpecial = 'none';
    this.phaseTint = false;
    this.infiniteAmmo = false;
    this.fireRateMul = 1;
    this.reloadMul = 1;
    this.kick = 0;
    this.recoilPitch = 0;
    this.recoilYaw = 0;
    this.flashTime = 0;
    this.flash.visible = false;
    this.flashLight.intensity = 0;
    this.gun.position.set(0.28, -0.24, -0.55);
    this.gun.rotation.set(0, 0, 0);
  }

  dispose(): void {
    this.gun.removeFromParent();
    for (const d of this.disposables) d.dispose();
    this.disposables = [];
  }

  private findEnemy(obj: THREE.Object3D): Enemy | null {
    let o: THREE.Object3D | null = obj;
    while (o) {
      if (o.userData.enemy) return o.userData.enemy as Enemy;
      o = o.parent;
    }
    return null;
  }

  private findProp(obj: THREE.Object3D): FieldProp | null {
    let o: THREE.Object3D | null = obj;
    while (o) {
      if (o.userData.prop) return o.userData.prop as FieldProp;
      o = o.parent;
    }
    return null;
  }
}