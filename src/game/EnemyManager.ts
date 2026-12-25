import * as THREE from 'three';
import { Enemy, EnemyCallbacks, EnemyKind, EnemyStats, ENEMY_GLOW } from './Enemy';
import { Effects } from './Effects';
import { Arena } from './Arena';
import { ARENA_HALF, WALL_HEIGHT } from './constants';
import { pointInsideObstacle } from './collision';
import { WaveModifier, pickWaveModifier } from './Buffs';

interface Projectile {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  damage: number;
  life: number;
}

interface Drop {
  mesh: THREE.Mesh;
  kind: 'health' | 'credit';
  value: number;
  life: number;
  phase: number;
}

export interface RadarBlip {
  x: number;
  z: number;
  kind: EnemyKind;
}

export interface DropPos {
  x: number;
  z: number;
}

const SPAWN_INTERVAL = 0.55;
const INTERMISSION_TIME = 5;
const FIRST_INTERMISSION = 2.5;
const PROJECTILE_RADIUS_HIT = 0.55;
const DROP_LIFE = 15;
const PICKUP_RADIUS = 1.4;

/** 管理敌人生命周期、波次编成、能量弹、掉落物和自爆结算。 */
export class EnemyManager {
  enemies: Enemy[] = [];
  wave = 0;

  onPlayerDamage: (damage: number) => void = () => {};
  onEnemyShoot: () => void = () => {};
  onEnemyKilled: (kind: EnemyKind, wave: number, pos: THREE.Vector3) => void =
    () => {};
  onWaveStart: (wave: number) => void = () => {};
  onWaveClear: (wave: number) => void = () => {};
  onIntermission: (secondsLeft: number) => void = () => {};
  onPickup: (
    kind: 'health' | 'credit',
    value: number,
    pos: THREE.Vector3
  ) => void = () => {};
  onExplosion: (strength: number) => void = () => {};
  onWaveModifier: (mod: WaveModifier | null) => void = () => {};
  onBossEnrage: (enemy: Enemy) => void = () => {};

  /** A2:当前波次修饰符。 */
  private mod: WaveModifier | null = null;
  private lastModId = '';
  /** A1:抽卡 buff 带来的掉落/拾取倍率,由 Game 设置。 */
  dropBonusMul = 1;
  pickupMul = 1;
  /** 每日挑战注入的确定性随机源;平时为 Math.random。 */
  private rng: () => number = Math.random;

  setRng(rng: (() => number) | null): void {
    this.rng = rng ?? Math.random;
  }

  nextRandom(): number {
    return this.rng();
  }

  get rewardMul(): number {
    return this.mod?.rewardMul ?? 1;
  }

  private scene: THREE.Scene;
  private effects: Effects;
  private projectiles: Projectile[] = [];
  private drops: Drop[] = [];

  private projGeo: THREE.SphereGeometry;
  private projMats: Record<string, THREE.MeshBasicMaterial>;
  private healthGeo: THREE.BoxGeometry;
  private healthMat: THREE.MeshStandardMaterial;
  private creditGeo: THREE.OctahedronGeometry;
  private creditMat: THREE.MeshBasicMaterial;

  private spawnQueue: EnemyKind[] = [];
  private spawnTimer = 0;
  private lastPlayerX = 0;
  private lastPlayerZ = 0;
  private phase: 'idle' | 'spawning' | 'combat' | 'intermission' = 'idle';
  private intermissionTimer = 0;

  private enemyCallbacks: EnemyCallbacks = {
    fire: (from, to, stats) => {
      this.spawnProjectile(from, to, stats);
    },
    melee: (enemy) => {
      this.onPlayerDamage(enemy.stats.damage);
    },
    explode: (enemy) => {
      const pos = enemy.group.position.clone();
      this.removeEnemy(enemy);
      this.explodeAt(pos, enemy.stats, 1);
    },
    enrage: (enemy) => {
      this.onBossEnrage(enemy);
    },
  };

  constructor(scene: THREE.Scene, effects: Effects) {
    this.scene = scene;
    this.effects = effects;

    this.projGeo = new THREE.SphereGeometry(0.16, 10, 8);
    this.projMats = {
      normal: new THREE.MeshBasicMaterial({ color: 0xff7733 }),
      heavy: new THREE.MeshBasicMaterial({ color: 0xff3355 }),
      boss: new THREE.MeshBasicMaterial({ color: 0xcc55ff }),
    };

    this.healthGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
    this.healthMat = new THREE.MeshStandardMaterial({
      color: 0x1fdd7f,
      emissive: 0x0a5c35,
      roughness: 0.4,
    });
    this.creditGeo = new THREE.OctahedronGeometry(0.26);
    this.creditMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
  }

  get remaining(): number {
    return this.enemies.length + this.spawnQueue.length;
  }

  get boss(): Enemy | undefined {
    return this.enemies.find((e) => e.kind === 'boss');
  }

  get radarBlips(): RadarBlip[] {
    return this.enemies.map((e) => ({
      x: e.group.position.x,
      z: e.group.position.z,
      kind: e.kind,
    }));
  }

  get dropPositions(): DropPos[] {
    return this.drops.map((d) => ({
      x: d.mesh.position.x,
      z: d.mesh.position.z,
    }));
  }

  enemyRoots(): THREE.Object3D[] {
    return this.enemies.map((e) => e.group);
  }

  reset(): void {
    for (const enemy of this.enemies) enemy.dispose();
    this.enemies = [];
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    this.projectiles = [];
    this.removeDropMeshes();
    this.wave = 0;
    this.spawnQueue = [];
    this.spawnTimer = 0;
    this.mod = null;
    this.lastModId = '';
    this.dropBonusMul = 1;
    this.pickupMul = 1;
    this.phase = 'intermission';
    this.intermissionTimer = FIRST_INTERMISSION;
    this.onIntermission(Math.ceil(this.intermissionTimer));
    this.onWaveModifier(null);
  }

  update(dt: number, playerPos: THREE.Vector3, arena: Arena): void {
    this.lastPlayerX = playerPos.x;
    this.lastPlayerZ = playerPos.z;

    switch (this.phase) {
      case 'intermission':
        this.intermissionTimer -= dt;
        this.onIntermission(Math.max(0, Math.ceil(this.intermissionTimer)));
        if (this.intermissionTimer <= 0) {
          this.startWave(this.wave + 1);
        }
        break;

      case 'spawning': {
        this.spawnTimer -= dt;
        const cap = Math.min(5 + this.wave, 14);
        if (
          this.spawnQueue.length > 0 &&
          this.spawnTimer <= 0 &&
          this.enemies.length < cap
        ) {
          this.spawnOne(arena.spawnPoints);
          this.spawnTimer = SPAWN_INTERVAL;
        }
        if (this.spawnQueue.length === 0) this.phase = 'combat';
        this.updateEnemies(dt, playerPos, arena);
        break;
      }

      case 'combat': {
        this.updateEnemies(dt, playerPos, arena);
        if (this.enemies.length === 0) {
          this.phase = 'intermission';
          this.intermissionTimer = INTERMISSION_TIME;
          this.onWaveClear(this.wave);
        }
        break;
      }

      case 'idle':
        break;
    }

    this.updateProjectiles(dt, playerPos, arena.obstacles);
    this.updateDrops(dt, playerPos);
  }

  applyDamage(enemy: Enemy, damage: number): boolean {
    const dead = enemy.hit(damage);
    if (!dead) return false;

    const kind = enemy.kind;
    const pos = enemy.group.position.clone();
    const stats = enemy.stats;

    this.effects.addDebris(pos, 0xff7744, kind === 'boss' ? 26 : 12);
    // M1:按敌人发光色的能量爆散 + 地面冲击环,击杀反馈更有辨识度
    const glow = ENEMY_GLOW[kind];
    const burstPos = new THREE.Vector3(pos.x, 1.0 * enemy.stats.scale, pos.z);
    this.effects.addEnergyBurst(
      burstPos,
      glow,
      kind === 'boss' ? 24 : kind === 'tank' ? 16 : 12
    );
    this.effects.addRing(pos, glow, kind === 'boss' ? 4 : kind === 'tank' ? 2.6 : 1.8);
    this.removeEnemy(enemy);
    this.maybeDrop(pos, kind);
    this.onEnemyKilled(kind, this.wave, pos);

    if (kind === 'kamikaze') {
      // 被击毁时也会爆炸,近身击杀有风险
      this.explodeAt(pos, stats, 0.6);
    }
    if (kind === 'splitter') {
      // B1:死亡分裂成两只小侦察兵
      this.spawnSplitterChild(pos);
      this.spawnSplitterChild(pos);
    }
    if (kind === 'boss') {
      this.effects.addExplosion(new THREE.Vector3(pos.x, 1.5, pos.z), 6);
      this.onExplosion(1);
    }
    return true;
  }

  dispose(): void {
    this.reset();
    this.projGeo.dispose();
    for (const m of Object.values(this.projMats)) m.dispose();
    this.healthGeo.dispose();
    this.healthMat.dispose();
    this.creditGeo.dispose();
    this.creditMat.dispose();
  }

  private startWave(n: number): void {
    this.wave = n;
    this.mod = pickWaveModifier(n, this.lastModId, this.rng);
    this.lastModId = this.mod?.id ?? '';
    this.spawnQueue = this.buildWaveQueue(n);
    this.spawnTimer = 0;
    this.phase = 'spawning';
    this.onIntermission(0);
    this.onWaveStart(n);
    this.onWaveModifier(this.mod);
  }

  /** 调试面板:清掉当前敌人并直接跳到第 n 波。 */
  debugStartWave(n: number): void {
    for (const e of [...this.enemies]) e.dispose();
    this.enemies = [];
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    this.projectiles = [];
    this.startWave(Math.max(1, Math.min(99, Math.floor(n))));
  }

  /** 调试面板:清空出场队列。 */
  debugClearQueue(): void {
    this.spawnQueue = [];
    if (this.phase === 'spawning') this.phase = 'combat';
  }

  private buildWaveQueue(n: number): EnemyKind[] {
    const q: EnemyKind[] = [];

    if (n % 5 === 0) {
      q.push('boss');
      const escorts = 2 + Math.floor(n / 5);
      for (let i = 0; i < escorts; i++) {
        q.push(i % 2 === 0 ? 'scout' : 'grunt');
      }
    } else {
      const cm = this.mod?.countMul ?? 1;
      for (let i = 0; i < Math.round((3 + n) * cm); i++) q.push('grunt');
      if (n >= 2)
        for (let i = 0; i < Math.round(Math.floor(n / 2) * cm); i++)
          q.push('scout');
      if (n >= 3)
        for (let i = 0; i < Math.round(Math.floor((n - 1) / 3) * cm); i++)
          q.push('tank');
      if (n >= 4)
        for (let i = 0; i < Math.round(Math.floor(n / 4) * cm); i++)
          q.push('kamikaze');
      // B1:第 5 波起加入狙击兵,第 8 波起加入分裂体
      if (n >= 5)
        for (let i = 0; i < Math.round(Math.floor(n / 4) * cm); i++)
          q.push('sentinel');
      if (n >= 7)
        for (let i = 0; i < Math.round(Math.floor((n - 5) / 3) * cm); i++)
          q.push('splitter');
      for (let i = 0; i < (this.mod?.extraKamikaze ?? 0); i++)
        q.push('kamikaze');
    }

    // 打乱出场顺序
    for (let i = q.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      [q[i], q[j]] = [q[j], q[i]];
    }
    return q;
  }

  private buildStats(kind: EnemyKind, wave: number): EnemyStats {
    const s = this.buildBaseStats(kind, wave);
    const m = this.mod;
    if (m) {
      s.hp = Math.round(s.hp * m.hpMul);
      s.speed *= m.speedMul;
      s.damage = Math.round(s.damage * m.damageMul);
    }
    return s;
  }

  private buildBaseStats(kind: EnemyKind, wave: number): EnemyStats {
    switch (kind) {
      case 'scout':
        return {
          kind,
          hp: 8 + wave * 4,
          speed: Math.min(3.8 + wave * 0.25, 5.5),
          damage: 8 + wave,
          fireInterval: 0,
          projectileSpeed: 0,
          projScale: 0,
          fireRange: 0,
          radius: 0.45,
          scale: 0.72,
          stopDistance: 0,
          melee: true,
          explodes: false,
          explodeRadius: 0,
        };
      case 'tank':
        return {
          kind,
          hp: 55 + wave * 18,
          speed: Math.min(1.1 + wave * 0.1, 2),
          damage: 16 + wave * 2,
          fireInterval: 3.2,
          projectileSpeed: 9,
          projScale: 1.9,
          fireRange: 20,
          radius: 0.95,
          scale: 1.5,
          stopDistance: 13,
          melee: false,
          explodes: false,
          explodeRadius: 0,
        };
      case 'kamikaze':
        return {
          kind,
          hp: 12 + wave * 5,
          speed: Math.min(3.2 + wave * 0.25, 5),
          damage: 22 + wave * 2,
          fireInterval: 0,
          projectileSpeed: 0,
          projScale: 0,
          fireRange: 0,
          radius: 0.55,
          scale: 0.9,
          stopDistance: 0,
          melee: false,
          explodes: true,
          explodeRadius: 2.3,
        };
      case 'sentinel':
        // B1:狙击兵 — 远程高伤,始终与玩家保持距离
        return {
          kind,
          hp: 14 + wave * 5,
          speed: Math.min(2.0 + wave * 0.15, 3.2),
          damage: 14 + Math.round(wave * 1.5),
          fireInterval: 2.8,
          projectileSpeed: 16,
          projScale: 0.7,
          fireRange: 32,
          radius: 0.5,
          scale: 0.85,
          stopDistance: 22,
          melee: false,
          explodes: false,
          explodeRadius: 0,
        };
      case 'splitter':
        // B1:分裂体 — 近战中型,死亡时裂成两只小侦察兵
        return {
          kind,
          hp: 30 + wave * 10,
          speed: Math.min(2.2 + wave * 0.15, 3.4),
          damage: 10 + wave,
          fireInterval: 0,
          projectileSpeed: 0,
          projScale: 0,
          fireRange: 0,
          radius: 0.7,
          scale: 1.15,
          stopDistance: 0,
          melee: true,
          explodes: false,
          explodeRadius: 0,
        };
      case 'boss':
        return {
          kind,
          hp: 500 + wave * 150,
          speed: 1.3,
          damage: 14 + wave,
          fireInterval: 2.4,
          projectileSpeed: 12,
          projScale: 1.5,
          fireRange: 26,
          radius: 1.5,
          scale: 2.6,
          stopDistance: 14,
          melee: false,
          explodes: false,
          explodeRadius: 0,
        };
      default:
        return {
          kind: 'grunt',
          hp: 18 + wave * 8,
          speed: Math.min(1.8 + wave * 0.2, 3.6),
          damage: 7 + wave,
          fireInterval: Math.max(2.6 - wave * 0.15, 1.3),
          projectileSpeed: 11 + wave,
          projScale: 1,
          fireRange: 22,
          radius: 0.6,
          scale: 1,
          stopDistance: 11,
          melee: false,
          explodes: false,
          explodeRadius: 0,
        };
    }
  }

  private spawnOne(spawnPoints: THREE.Vector3[]): void {
    const kind = this.spawnQueue.shift();
    if (!kind) return;

    // 优先选择离玩家远的出生点
    let best = spawnPoints[0];
    let bestDist = -1;
    for (const p of spawnPoints) {
      const d = Math.hypot(p.x - this.lastPlayerX, p.z - this.lastPlayerZ);
      if (d > bestDist) {
        bestDist = d;
        best = p;
      }
    }

    const enemy = new Enemy(best, this.buildStats(kind, this.wave));
    enemy.group.traverse((obj) => {
      obj.userData.enemy = enemy;
    });
    this.scene.add(enemy.group);
    this.enemies.push(enemy);
  }

  private removeEnemy(enemy: Enemy): void {
    const idx = this.enemies.indexOf(enemy);
    if (idx >= 0) this.enemies.splice(idx, 1);
    enemy.dispose();
  }

  private spawnSplitterChild(pos: THREE.Vector3): void {
    const stats = this.buildStats('scout', this.wave);
    stats.hp = Math.round(stats.hp * 0.6);
    stats.damage = Math.round(stats.damage * 0.7);
    stats.scale = 0.6;
    stats.radius = 0.35;
    const spawn = new THREE.Vector3(
      pos.x + (this.rng() - 0.5) * 1.6,
      0,
      pos.z + (this.rng() - 0.5) * 1.6
    );
    const enemy = new Enemy(spawn, stats);
    enemy.group.traverse((obj) => {
      obj.userData.enemy = enemy;
    });
    this.scene.add(enemy.group);
    this.enemies.push(enemy);
  }

  private updateEnemies(
    dt: number,
    playerPos: THREE.Vector3,
    arena: Arena
  ): void {
    // 倒序遍历:回调中可能移除敌人
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      this.enemies[i].update(
        dt,
        playerPos,
        arena.obstacles,
        this.enemies,
        arena.collidables,
        this.enemyCallbacks
      );
    }
  }

  private explodeAt(pos: THREE.Vector3, stats: EnemyStats, damageScale: number): void {
    const radius = stats.explodeRadius + 1.5;
    this.effects.addExplosion(new THREE.Vector3(pos.x, 1, pos.z), radius);

    const playerDist = Math.hypot(
      pos.x - this.lastPlayerX,
      pos.z - this.lastPlayerZ
    );
    if (playerDist < radius) {
      const t = 1 - playerDist / radius;
      this.onPlayerDamage(
        Math.round(stats.damage * damageScale * (0.5 + t * 0.5))
      );
      this.onExplosion(Math.min(1, 0.3 + t));
    } else {
      this.onExplosion(0.25);
    }
  }

  private maybeDrop(pos: THREE.Vector3, kind: EnemyKind): void {
    if (kind === 'boss') {
      this.spawnDrop('health', 50, pos);
      this.spawnDrop('credit', 300, pos);
      return;
    }
    const dm = (this.mod?.dropMul ?? 1) * this.dropBonusMul;
    const roll = this.rng();
    if (roll < 0.13 * dm) {
      this.spawnDrop('health', 25, pos);
    } else if (roll < 0.27 * dm) {
      this.spawnDrop('credit', Math.round((60 + this.wave * 6) * dm), pos);
    }
  }

  private spawnDrop(
    kind: 'health' | 'credit',
    value: number,
    pos: THREE.Vector3
  ): void {
    const mesh =
      kind === 'health'
        ? new THREE.Mesh(this.healthGeo, this.healthMat)
        : new THREE.Mesh(this.creditGeo, this.creditMat);
    mesh.position.set(
      pos.x + (Math.random() - 0.5) * 1.2,
      0.55,
      pos.z + (Math.random() - 0.5) * 1.2
    );
    this.scene.add(mesh);
    this.drops.push({ mesh, kind, value, life: DROP_LIFE, phase: Math.random() * 6 });
  }

  private updateDrops(dt: number, playerPos: THREE.Vector3): void {
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.life -= dt;
      d.phase += dt;
      d.mesh.position.y = 0.55 + Math.sin(d.phase * 3) * 0.12;
      d.mesh.rotation.y += dt * 2.5;

      const dist = Math.hypot(
        d.mesh.position.x - playerPos.x,
        d.mesh.position.z - playerPos.z
      );

      if (dist < PICKUP_RADIUS * this.pickupMul) {
        this.onPickup(d.kind, d.value, d.mesh.position.clone());
        this.scene.remove(d.mesh);
        this.drops.splice(i, 1);
      } else if (d.life <= 0) {
        this.scene.remove(d.mesh);
        this.drops.splice(i, 1);
      }
    }
  }

  private removeDropMeshes(): void {
    for (const d of this.drops) this.scene.remove(d.mesh);
    this.drops = [];
  }

  private spawnProjectile(
    from: THREE.Vector3,
    to: THREE.Vector3,
    stats: EnemyStats
  ): void {
    const dir = new THREE.Vector3().subVectors(to, from).normalize();
    dir.x += (this.rng() - 0.5) * 0.03;
    dir.y += (this.rng() - 0.5) * 0.02;
    dir.z += (this.rng() - 0.5) * 0.03;
    dir.normalize();

    const matKey =
      stats.kind === 'boss' ? 'boss' : stats.kind === 'tank' ? 'heavy' : 'normal';
    const mesh = new THREE.Mesh(this.projGeo, this.projMats[matKey]);
    mesh.position.copy(from);
    mesh.scale.setScalar(stats.projScale);
    this.scene.add(mesh);
    this.onEnemyShoot();

    this.projectiles.push({
      mesh,
      vel: dir.multiplyScalar(stats.projectileSpeed),
      damage: stats.damage,
      life: 5,
    });
  }

  private updateProjectiles(
    dt: number,
    playerPos: THREE.Vector3,
    obstacles: Arena['obstacles']
  ): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      const pos = p.mesh.position;

      let remove =
        p.life <= 0 ||
        Math.abs(pos.x) > ARENA_HALF + 1 ||
        Math.abs(pos.z) > ARENA_HALF + 1 ||
        pos.y < 0 ||
        pos.y > WALL_HEIGHT;

      if (
        !remove &&
        Math.hypot(pos.x - playerPos.x, pos.z - playerPos.z) <
          PROJECTILE_RADIUS_HIT &&
        pos.y > 0.1 &&
        pos.y < 1.9
      ) {
        this.effects.addSparks(pos, 0xff4444, 4);
        this.onPlayerDamage(p.damage);
        remove = true;
      }

      if (
        !remove &&
        pointInsideObstacle(pos.x, pos.y, pos.z, obstacles)
      ) {
        this.effects.addSparks(pos, 0xffaa55, 5);
        remove = true;
      }

      if (remove) {
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }
  }
}