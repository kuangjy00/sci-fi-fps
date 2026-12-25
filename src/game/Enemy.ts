import * as THREE from 'three';
import { ARENA_HALF } from './constants';
import { Obstacle, moveWithCollision } from './collision';

export type EnemyKind =
  | 'grunt'
  | 'scout'
  | 'tank'
  | 'kamikaze'
  | 'boss'
  | 'sentinel'
  | 'splitter';

export interface EnemyStats {
  kind: EnemyKind;
  hp: number;
  speed: number;
  damage: number;
  fireInterval: number;
  projectileSpeed: number;
  projScale: number;
  fireRange: number;
  radius: number;
  scale: number;
  stopDistance: number;
  melee: boolean;
  explodes: boolean;
  explodeRadius: number;
}

export interface EnemyCallbacks {
  fire: (from: THREE.Vector3, to: THREE.Vector3, stats: EnemyStats) => void;
  melee: (enemy: Enemy) => void;
  explode: (enemy: Enemy) => void;
  /** M5:BOSS 阶段切换(2/3),伴随短暂停顿与登场反馈。 */
  phaseShift: (boss: Enemy, phase: number) => void;
  /** M5:BOSS 请求释放特殊攻击;返回 false 表示管理器暂不接受(稍后重试)。 */
  bossAttack: (boss: Enemy, kind: 'laser' | 'orbital') => boolean;
}

/** M5:精英词缀 — 第 3 波起在非 Boss 波限量出现的强化变体。 */
export type EliteAffix = 'frenzy' | 'bulwark' | 'volatile';

export const ELITE_AFFIX_META: Record<
  EliteAffix,
  { name: string; icon: string; color: number; css: string; desc: string }
> = {
  frenzy: {
    name: '狂怒体',
    icon: '狂',
    color: 0xff5522,
    css: '#ff5522',
    desc: '高速逼近,伤害更高',
  },
  bulwark: {
    name: '护盾体',
    icon: '盾',
    color: 0x44aaff,
    css: '#44aaff',
    desc: '能量护盾会吸收大量伤害',
  },
  volatile: {
    name: '爆裂体',
    icon: '爆',
    color: 0xb6ff33,
    css: '#b6ff33',
    desc: '死亡时剧烈爆炸,别贴脸补枪',
  },
};

/** M1:各敌人类型的发光色(死亡爆散粒子复用)。 */
export const ENEMY_GLOW: Record<EnemyKind, number> = {
  grunt: 0xff3344,
  scout: 0xffd166,
  tank: 0xff8c42,
  kamikaze: 0x6dff5e,
  boss: 0xb46bff,
  sentinel: 0x7df3ff,
  splitter: 0x4ecdc4,
};

const UP = new THREE.Vector3(0, 1, 0);

/** 悬浮战斗机器人:按类型追踪/保持距离/近战/自爆/BOSS 弹幕。 */
export class Enemy {
  readonly group = new THREE.Group();
  readonly kind: EnemyKind;
  readonly stats: EnemyStats;
  hp: number;
  readonly maxHp: number;

  private fireTimer: number;
  private attackTimer = 0;
  private flashTime = 0;
  private bobPhase = Math.random() * Math.PI * 2;
  private stuckTimer = 0;
  private strafeDir = Math.random() < 0.5 ? 1 : -1;
  private burstLeft = 0;
  private burstTimer = 0;
  private attackCount = 0;

  /** M5:精英词缀(null=普通敌人)。 */
  readonly affix: EliteAffix | null;
  /** M5:护盾体当前护盾量;shieldMax>0 时生效。 */
  shieldHp = 0;
  shieldMax = 0;
  private shieldBroken = false;
  /** M5:BOSS 阶段(1/2/3),仅 boss 使用。 */
  bossPhase = 1;
  private staggerTimer = 0;
  private specialTimer = 6;

  private bodyMat: THREE.MeshStandardMaterial;
  private glowMat: THREE.MeshBasicMaterial;
  private core: THREE.Mesh | null = null;
  private aura: THREE.Mesh | null = null;
  private bubble: THREE.Mesh | null = null;
  private disposables: (THREE.BufferGeometry | THREE.Material)[] = [];
  private labelTex: THREE.CanvasTexture | null = null;

  private static losRay = new THREE.Raycaster();

  constructor(
    position: THREE.Vector3,
    stats: EnemyStats,
    affix: EliteAffix | null = null
  ) {
    this.kind = stats.kind;
    this.stats = stats;
    this.affix = affix;
    this.fireTimer = 1 + Math.random() * 1.5;

    // M5:词缀在构造时改写数值模板,再结算生命
    if (affix) {
      if (affix === 'frenzy') {
        stats.speed = Math.min(stats.speed * 1.55, 6);
        stats.damage = Math.round(stats.damage * 1.3);
        stats.hp = Math.round(stats.hp * 1.15);
        stats.scale *= 1.18;
      } else if (affix === 'bulwark') {
        stats.hp = Math.round(stats.hp * 0.9);
        stats.scale *= 1.1;
      } else {
        stats.hp = Math.round(stats.hp * 0.9);
        stats.damage = Math.round(stats.damage * 1.15);
      }
    }
    this.hp = stats.hp;
    this.maxHp = stats.hp;
    if (affix === 'bulwark') {
      this.shieldMax = Math.round(stats.hp * 0.6);
      this.shieldHp = this.shieldMax;
    }

    const track = <T extends THREE.BufferGeometry | THREE.Material>(d: T): T => {
      this.disposables.push(d);
      return d;
    };

    this.bodyMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x3a4656,
        roughness: 0.4,
        metalness: 0.85,
      })
    );
    this.glowMat = track(new THREE.MeshBasicMaterial({ color: ENEMY_GLOW[stats.kind] }));

    const bodyGeo = track(new THREE.BoxGeometry(0.7, 0.8, 0.45));
    const body = new THREE.Mesh(bodyGeo, this.bodyMat);
    body.position.y = 1.0;
    if (stats.kind === 'tank') body.scale.set(1.3, 1, 1.3);
    if (stats.kind === 'boss') body.scale.set(1.15, 1.1, 1.15);
    if (stats.kind === 'sentinel') body.scale.set(0.72, 1, 0.72);
    if (stats.kind === 'splitter') body.scale.set(1.2, 0.85, 1.2);
    this.group.add(body);

    if (stats.kind === 'sentinel') {
      // 狙击兵:细长枪管
      const barrelGeo = track(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 8));
      const barrel = new THREE.Mesh(barrelGeo, this.bodyMat);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0.46, 1.05, 0.45);
      this.group.add(barrel);
    }

    const headGeo = track(new THREE.BoxGeometry(0.45, 0.35, 0.4));
    const head = new THREE.Mesh(headGeo, this.bodyMat);
    head.position.y = 1.62;
    head.userData.head = true;
    this.group.add(head);

    const eyeGeo = track(new THREE.BoxGeometry(0.3, 0.07, 0.06));
    const eye = new THREE.Mesh(eyeGeo, this.glowMat);
    eye.position.set(0, 1.64, 0.21);
    eye.userData.head = true;
    this.group.add(eye);

    const armGeo = track(new THREE.BoxGeometry(0.16, 0.62, 0.16));
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(armGeo, this.bodyMat);
      arm.position.set(side * 0.46, 1.0, 0);
      this.group.add(arm);
    }

    const ringGeo = track(new THREE.TorusGeometry(0.34, 0.055, 8, 20));
    const ring = new THREE.Mesh(ringGeo, this.glowMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.32;
    this.group.add(ring);

    if (stats.kind === 'kamikaze') {
      const coreGeo = track(new THREE.SphereGeometry(0.2, 10, 8));
      this.core = new THREE.Mesh(coreGeo, this.glowMat);
      this.core.position.set(0, 1.05, 0.28);
      this.group.add(this.core);
    }

    // M5:精英视觉 — 词缀色光环 + 头顶标识 + 专属特效
    if (affix) {
      const meta = ELITE_AFFIX_META[affix];
      this.glowMat.color.setHex(meta.color);

      const auraGeo = track(new THREE.RingGeometry(0.52, 0.7, 28));
      const auraMat = track(
        new THREE.MeshBasicMaterial({
          color: meta.color,
          transparent: true,
          opacity: 0.5,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      this.aura = new THREE.Mesh(auraGeo, auraMat);
      this.aura.rotation.x = -Math.PI / 2;
      this.aura.position.y = 0.07;
      this.group.add(this.aura);

      if (affix === 'bulwark') {
        const bubGeo = track(new THREE.SphereGeometry(1.05, 14, 10));
        const bubMat = track(
          new THREE.MeshBasicMaterial({
            color: 0x44aaff,
            transparent: true,
            opacity: 0.16,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        this.bubble = new THREE.Mesh(bubGeo, bubMat);
        this.bubble.position.y = 1.0;
        // 护盾泡不参与弹道射线,避免挡住本体命中判定
        this.bubble.raycast = () => {};
        this.group.add(this.bubble);
      }
      if (affix === 'volatile') {
        const coreGeo = track(new THREE.SphereGeometry(0.24, 10, 8));
        this.core = new THREE.Mesh(coreGeo, this.glowMat);
        this.core.position.set(0, 1.1, 0.28);
        this.group.add(this.core);
      }

      // 头顶词缀标识(Canvas 程序化贴图,始终面向相机)
      const canvas = document.createElement('canvas');
      canvas.width = 96;
      canvas.height = 48;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.font = 'bold 34px "Microsoft YaHei", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 6;
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.9)';
        ctx.strokeText(meta.icon, 48, 24);
        ctx.fillStyle = meta.css;
        ctx.fillText(meta.icon, 48, 24);
        this.labelTex = new THREE.CanvasTexture(canvas);
        const mat = track(new THREE.SpriteMaterial({
          map: this.labelTex,
          transparent: true,
          depthWrite: false,
        }));
        const sprite = new THREE.Sprite(mat);
        sprite.position.y = 2.35;
        sprite.scale.set(0.85, 0.42, 1);
        sprite.raycast = () => {};
        this.group.add(sprite);
      }
    }

    this.group.scale.setScalar(stats.scale);
    this.group.position.set(position.x, 0, position.z);
  }

  /** 返回该次伤害是否导致死亡。护盾体会先吸收伤害。 */
  hit(damage: number): boolean {
    this.flashTime = 0.12;
    if (this.shieldMax > 0 && this.shieldHp > 0) {
      const absorbed = Math.min(this.shieldHp, damage);
      this.shieldHp -= absorbed;
      damage -= absorbed;
      if (this.shieldHp <= 0) this.shieldBroken = true;
      if (damage <= 0) return false;
    }
    this.hp -= damage;
    return this.hp <= 0;
  }

  /** 消耗「护盾刚被击破」标志(管理器读取后播放破盾反馈)。 */
  consumeShieldBreak(): boolean {
    const b = this.shieldBroken;
    this.shieldBroken = false;
    return b;
  }

  update(
    dt: number,
    playerPos: THREE.Vector3,
    obstacles: Obstacle[],
    others: Enemy[],
    collidables: THREE.Object3D[],
    cb: EnemyCallbacks
  ): void {
    const s = this.stats;
    this.bobPhase += dt * 3;
    this.group.position.y = Math.sin(this.bobPhase) * 0.08;

    if (this.core) {
      this.core.scale.setScalar(1 + Math.sin(this.bobPhase * 2.5) * 0.3);
    }

    // M5:精英光环脉动 + 护盾泡透明度随护盾量变化
    if (this.aura) {
      const mat = this.aura.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.35 + 0.25 * Math.sin(this.bobPhase * 2);
      this.aura.scale.setScalar(1 + 0.12 * Math.sin(this.bobPhase * 2));
    }
    if (this.bubble) {
      const mat = this.bubble.material as THREE.MeshBasicMaterial;
      const frac = this.shieldMax > 0 ? this.shieldHp / this.shieldMax : 0;
      mat.opacity = 0.04 + 0.14 * frac;
      this.bubble.visible = frac > 0;
    }

    if (this.flashTime > 0) {
      this.flashTime -= dt;
      const f = Math.max(this.flashTime, 0) / 0.12;
      this.bodyMat.emissive.setRGB(f, f * 0.15, f * 0.15);
    } else {
      this.bodyMat.emissive.setRGB(0, 0, 0);
    }

    const pos = this.group.position;
    const dx = playerPos.x - pos.x;
    const dz = playerPos.z - pos.z;
    const dist = Math.hypot(dx, dz) || 0.001;

    // M5:BOSS 三阶段 — 70%/35% 血量切阶,切阶短暂停顿(不锁玩家),
    // 最终阶段继承原半血狂暴(移速与射速提升)。
    if (s.kind === 'boss' && this.hp > 0) {
      const frac = this.hp / this.maxHp;
      const target = frac <= 0.35 ? 3 : frac <= 0.7 ? 2 : 1;
      if (target > this.bossPhase) {
        this.bossPhase = target;
        this.staggerTimer = 0.8;
        this.specialTimer = 3.5;
        if (target === 3) {
          s.speed *= 1.4;
          s.fireInterval = Math.max(0.9, s.fireInterval * 0.7);
          this.glowMat.color.setHex(0xff2244);
        }
        cb.phaseShift(this, target);
      }
    }

    // 阶段切换停顿:只保留悬浮/受击表现,不移动不攻击
    if (this.staggerTimer > 0) {
      this.staggerTimer -= dt;
      return;
    }

    this.group.rotation.y = Math.atan2(dx, dz);

    // M5:BOSS 特殊攻击调度 — 二阶段解锁激光/轨道轰炸,三阶段加环形弹幕
    if (s.kind === 'boss' && this.bossPhase >= 2 && this.burstLeft === 0) {
      this.specialTimer -= dt;
      if (this.specialTimer <= 0) {
        this.specialTimer = this.bossPhase >= 3 ? 5.5 : 8;
        // 特殊攻击期间压低常规射击频率,给玩家输出窗口
        this.fireTimer = Math.max(this.fireTimer, 2.6);
        const pool =
          this.bossPhase >= 3
            ? (['laser', 'orbital', 'ring'] as const)
            : (['laser', 'orbital'] as const);
        const pick = pool[Math.floor(Math.random() * pool.length)];
        if (pick === 'ring') {
          this.fireRingBarrage(cb);
        } else if (!cb.bossAttack(this, pick)) {
          // 管理器已有同类演出在结算,短暂延迟后重试
          this.specialTimer = 1.5;
        }
      }
    }

    // 自爆型:进入引爆距离直接爆炸
    if (s.explodes && dist < s.explodeRadius) {
      cb.explode(this);
      return;
    }

    // 移动意图
    let moveX = 0;
    let moveZ = 0;
    if (s.explodes || s.melee) {
      // 冲锋型:一直逼近
      const holdDist = s.melee ? 1.3 : s.explodeRadius * 0.75;
      if (dist > holdDist) {
        moveX = dx / dist;
        moveZ = dz / dist;
      }
    } else if (dist > s.stopDistance) {
      moveX = dx / dist;
      moveZ = dz / dist;
    } else if (dist < s.stopDistance * 0.5) {
      moveX = -dx / dist;
      moveZ = -dz / dist;
    }

    // 同伴分离
    for (const other of others) {
      if (other === this) continue;
      const ox = pos.x - other.group.position.x;
      const oz = pos.z - other.group.position.z;
      const d = Math.hypot(ox, oz);
      const minDist = s.radius + other.stats.radius + 0.4;
      if (d < minDist && d > 0.001) {
        moveX += (ox / d) * 0.7;
        moveZ += (oz / d) * 0.7;
      }
    }

    const moveLen = Math.hypot(moveX, moveZ);
    if (moveLen > 0.001) {
      const step = s.speed * dt;
      const res = moveWithCollision(
        pos.x,
        pos.z,
        (moveX / moveLen) * step,
        (moveZ / moveLen) * step,
        s.radius,
        obstacles,
        ARENA_HALF
      );
      pos.x = res.x;
      pos.z = res.z;

      if (!res.blocked) {
        this.stuckTimer = 0;
      } else {
        this.stuckTimer += dt;
        if (this.stuckTimer > 0.3) {
          this.strafeDir *= -1;
          this.stuckTimer = 0;
          const px = (-dz / dist) * this.strafeDir;
          const pz = (dx / dist) * this.strafeDir;
          const res2 = moveWithCollision(
            pos.x,
            pos.z,
            px * step * 2,
            pz * step * 2,
            s.radius,
            obstacles,
            ARENA_HALF
          );
          pos.x = res2.x;
          pos.z = res2.z;
        }
      }
    }

    // 近战攻击
    if (s.melee) {
      this.attackTimer -= dt;
      if (dist < 1.9 && this.attackTimer <= 0) {
        this.attackTimer = 0.9;
        cb.melee(this);
      }
      return;
    }

    // 远程射击
    if (this.burstLeft > 0) {
      this.burstTimer -= dt;
      if (this.burstTimer <= 0) {
        this.fireAt(playerPos, cb);
        this.burstLeft--;
        this.burstTimer = 0.16;
      }
      return;
    }

    this.fireTimer -= dt;
    if (this.fireTimer > 0) return;
    if (dist >= s.fireRange) {
      this.fireTimer = 0.3;
      return;
    }
    if (!this.hasLineOfSight(playerPos, collidables)) {
      this.fireTimer = 0.3;
      return;
    }

    this.fireTimer = s.fireInterval * (0.75 + Math.random() * 0.5);
    this.attackCount++;

    if (s.kind === 'boss' && this.attackCount % 3 === 0) {
      // BOSS 扇形弹幕;狂暴后弹幕更宽更密
      const eye = new THREE.Vector3(
        pos.x,
        1.6 * s.scale,
        pos.z
      );
      const chest = new THREE.Vector3(playerPos.x, 1.25, playerPos.z);
      const dir = new THREE.Vector3().subVectors(chest, eye).normalize();
      const perp = new THREE.Vector3().crossVectors(UP, dir).normalize();
      const half = this.bossPhase >= 3 ? 3 : 2;
      const gap = this.bossPhase >= 3 ? 2.0 : 2.4;
      for (let i = -half; i <= half; i++) {
        const target = chest.clone().addScaledVector(perp, i * gap);
        cb.fire(eye, target, s);
      }
    } else if (s.kind === 'boss') {
      this.burstLeft = 3;
      this.burstTimer = 0;
    } else {
      this.fireAt(playerPos, cb);
    }
  }

  dispose(): void {
    this.group.removeFromParent();
    this.labelTex?.dispose();
    for (const d of this.disposables) d.dispose();
    this.disposables = [];
  }

  /** M5 三阶段专属:360° 环形弹幕,留 3 组缺口保证可走位躲避。 */
  private fireRingBarrage(cb: EnemyCallbacks): void {
    const pos = this.group.position;
    const eye = new THREE.Vector3(pos.x, 1.6 * this.stats.scale, pos.z);
    const n = 18;
    const offset = Math.random() * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      // i%6 < 2 的三段作为安全缺口
      if (i % 6 < 2) continue;
      const ang = offset + (i / n) * Math.PI * 2;
      const target = new THREE.Vector3(
        eye.x + Math.cos(ang) * 12,
        1.2,
        eye.z + Math.sin(ang) * 12
      );
      cb.fire(eye, target, this.stats);
    }
  }

  private fireAt(playerPos: THREE.Vector3, cb: EnemyCallbacks): void {
    const pos = this.group.position;
    const from = new THREE.Vector3(pos.x, 1.55 * this.stats.scale, pos.z);
    const to = new THREE.Vector3(playerPos.x, 1.25, playerPos.z);
    cb.fire(from, to, this.stats);
  }

  private hasLineOfSight(
    target: THREE.Vector3,
    collidables: THREE.Object3D[]
  ): boolean {
    const pos = this.group.position;
    const eye = new THREE.Vector3(pos.x, 1.5 * this.stats.scale, pos.z);
    const toTarget = new THREE.Vector3(target.x, 1.3, target.z);
    const dir = new THREE.Vector3().subVectors(toTarget, eye);
    const d = dir.length();
    dir.normalize();

    const ray = Enemy.losRay;
    ray.set(eye, dir);
    ray.far = d;
    return ray.intersectObjects(collidables, false).length === 0;
  }
}