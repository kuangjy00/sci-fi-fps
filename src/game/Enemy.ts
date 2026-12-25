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
  enrage: (enemy: Enemy) => void;
}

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
  private enraged = false;

  private bodyMat: THREE.MeshStandardMaterial;
  private glowMat: THREE.MeshBasicMaterial;
  private core: THREE.Mesh | null = null;
  private disposables: (THREE.BufferGeometry | THREE.Material)[] = [];

  private static losRay = new THREE.Raycaster();

  constructor(position: THREE.Vector3, stats: EnemyStats) {
    this.kind = stats.kind;
    this.stats = stats;
    this.hp = stats.hp;
    this.maxHp = stats.hp;
    this.fireTimer = 1 + Math.random() * 1.5;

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

    this.group.scale.setScalar(stats.scale);
    this.group.position.set(position.x, 0, position.z);
  }

  /** 返回该次伤害是否导致死亡。 */
  hit(damage: number): boolean {
    this.hp -= damage;
    this.flashTime = 0.12;
    return this.hp <= 0;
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

    // B2:BOSS 半血进入二阶段,移速与射速提升
    if (s.kind === 'boss' && !this.enraged && this.hp > 0 && this.hp <= this.maxHp * 0.5) {
      this.enraged = true;
      s.speed *= 1.4;
      s.fireInterval = Math.max(0.9, s.fireInterval * 0.7);
      this.glowMat.color.setHex(0xff2244);
      cb.enrage(this);
    }

    this.group.rotation.y = Math.atan2(dx, dz);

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
      const half = this.enraged ? 3 : 2;
      const gap = this.enraged ? 2.0 : 2.4;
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
    for (const d of this.disposables) d.dispose();
    this.disposables = [];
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