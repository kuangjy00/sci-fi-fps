import * as THREE from 'three';
import { Effects } from './Effects';
import { Enemy } from './Enemy';
import { AudioSystem } from './Audio';
import { WEAPON } from './constants';
import { DEFAULT_WEAPON, WeaponDef, WEAPON_UPGRADE } from './Weapons';

export interface HitInfo {
  enemy: Enemy | null;
  point: THREE.Vector3;
}

/** 步枪:属性由 WeaponDef 驱动,支持多弹丸(霰弹)。 */
export class Weapon {
  readonly gun = new THREE.Group();
  def: WeaponDef = DEFAULT_WEAPON;
  ammo: number = DEFAULT_WEAPON.magSize;
  reloading = false;
  recoilPitch = 0;
  recoilYaw = 0;

  private reloadTimer = 0;
  private cooldown = 0;
  private kick = 0;
  private flashTime = 0;

  private muzzle: THREE.Object3D;
  private flash: THREE.Mesh;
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

    this.muzzle = new THREE.Object3D();
    this.muzzle.position.set(0, 0.02, -0.72);
    this.gun.add(this.muzzle);

    const flashGeo = new THREE.IcosahedronGeometry(0.08, 0);
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffe0a0,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.flash = new THREE.Mesh(flashGeo, flashMat);
    this.flash.position.copy(this.muzzle.position);
    this.flash.visible = false;
    this.gun.add(this.flash);
    this.disposables.push(flashGeo, flashMat);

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

  /** 按武器类型调整枪身比例,让不同武器看起来不同。 */
  private applyModel(): void {
    this.bodyMesh.scale.set(1, 1, 1);
    this.barrelMesh.scale.set(1, 1, 1);
    this.cellMesh.scale.set(1, 1, 1);
    this.barrelMesh.position.set(0, 0.02, -0.5);

    switch (this.def.id) {
      case 'smg':
        this.bodyMesh.scale.set(0.8, 0.85, 0.68);
        this.barrelMesh.scale.set(0.8, 0.55, 0.8);
        this.barrelMesh.position.z = -0.42;
        break;
      case 'shotgun':
        this.bodyMesh.scale.set(1.35, 1.25, 0.95);
        this.barrelMesh.scale.set(1.7, 0.85, 1.7);
        break;
      case 'sniper':
        this.bodyMesh.scale.set(0.85, 0.95, 1.25);
        this.barrelMesh.scale.set(0.75, 1.8, 0.75);
        this.barrelMesh.position.z = -0.62;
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

  get reloadingProgress(): number {
    if (!this.reloading) return 0;
    return 1 - this.reloadTimer / this.def.reloadTime;
  }

  startReload(): void {
    if (this.reloading || this.ammo >= this.def.magSize) return;
    this.reloading = true;
    this.reloadTimer = this.def.reloadTime;
    this.audio.reload();
  }

  /** 射击一次;返回所有弹丸的命中信息,无法射击时返回 null。 */
  tryShoot(
    camera: THREE.Camera,
    enemyRoots: THREE.Object3D[],
    moving: boolean
  ): HitInfo[] | null {
    if (this.reloading || this.cooldown > 0) return null;
    if (this.ammo <= 0) {
      if (!this.reloading) this.audio.empty();
      this.startReload();
      return null;
    }

    this.ammo--;
    this.cooldown = this.def.fireInterval;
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
    this.flash.scale.setScalar(0.8 + Math.random() * 0.6);
    this.flashLight.intensity = 8;
    this.audio.shoot(this.def.id);

    camera.updateMatrixWorld();
    const camPos = camera.getWorldPosition(new THREE.Vector3());
    const muzzleWorld = this.muzzle.getWorldPosition(new THREE.Vector3());

    const hits: HitInfo[] = [];
    const baseSpread =
      this.def.spread +
      (moving ? WEAPON.moveSpread * this.def.moveSpreadMul : 0) +
      this.recoilPitch * 0.35;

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
      let enemy: Enemy | null = null;

      if (intersections.length > 0) {
        const hit = intersections[0];
        endPoint = hit.point.clone();
        enemy = this.findEnemy(hit.object);
        this.effects.addSparks(
          endPoint,
          enemy ? 0x66eeff : 0xffcc88,
          enemy ? 6 : 4
        );
      }

      this.effects.addTracer(muzzleWorld, endPoint);
      hits.push({ enemy, point: endPoint });
    }

    return hits;
  }

  update(dt: number, moving: boolean, bobPhase: number): void {
    this.cooldown = Math.max(0, this.cooldown - dt);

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

  reset(): void {
    this.ammo = this.def.magSize;
    this.reloading = false;
    this.reloadTimer = 0;
    this.cooldown = 0;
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
}