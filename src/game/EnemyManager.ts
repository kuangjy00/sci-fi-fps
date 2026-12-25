import * as THREE from 'three';
import { Enemy, EnemyCallbacks, EnemyKind, EnemyStats, ENEMY_GLOW } from './Enemy';
import { Effects } from './Effects';
import { Arena } from './Arena';
import { ARENA_HALF, WALL_HEIGHT } from './constants';
import { pointInsideObstacle } from './collision';
import { WaveModifier, pickWaveModifier, mulberry32 } from './Buffs';
import {
  MissionSystem,
  MissionType,
  MissionSnapshot,
  pickMission,
} from './Mission';

interface Projectile {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  damage: number;
  life: number;
}

/** M3:编队出场条目 — pause 为该敌前的停顿(制造喘息/爆发节奏),side 决定包抄方向。 */
interface SpawnEntry {
  kind: EnemyKind;
  pause: number;
  side: 'far' | 'flank';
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
  /** M3:任务事件开始/结束(奖励结算在 Game 侧)。 */
  onMissionStart: (type: MissionType) => void = () => {};
  onMissionEnd: (type: MissionType, success: boolean, reason: string) => void =
    () => {};

  /** A2:当前波次修饰符。 */
  private mod: WaveModifier | null = null;
  private lastModId = '';
  /** M3:任务系统与触发记录。 */
  private mission: MissionSystem;
  private lastMissionType: MissionType | null = null;
  /** M3:每日挑战的种子;为 null 时任务类型用普通随机源。 */
  private missionSeed: number | null = null;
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

  private spawnQueue: SpawnEntry[] = [];
  private spawnTimer = 0;
  private lastPlayerX = 0;
  private lastPlayerZ = 0;
  /** M3:最近一帧的场地引用(任务生成敌人时取出生点)。 */
  private arenaRef: Arena | null = null;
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

    // M3:任务事件系统 — 生成/移除敌人复用本管理器,击杀事件回灌任务判定
    this.mission = new MissionSystem(scene, {
      buildStats: (kind, wave) => this.buildStats(kind, wave),
      spawnEnemy: (stats) => this.spawnAtFarthest(stats),
      removeEnemy: (e) => this.removeEnemy(e),
    });
    this.mission.onEnd = (info) =>
      this.onMissionEnd(info.type, info.success, info.reason);
  }

  /** M3:每日挑战注入任务专用种子(按波次派生,保证可复现);null=普通随机。 */
  setMissionSeed(seed: number | null): void {
    this.missionSeed = seed;
  }

  /** M3:当前任务快照(HUD/雷达消费)。 */
  get missionSnapshot(): MissionSnapshot | null {
    return this.mission.snapshot();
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
    this.mission.debugAbort();
    this.lastMissionType = null;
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
    this.arenaRef = arena;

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
          // M3:节奏停顿由下一条出场条目自带(前压密集/喘息/主力/包抄)
          this.spawnTimer = this.spawnQueue[0]?.pause ?? 0;
        }
        if (this.spawnQueue.length === 0) this.phase = 'combat';
        this.updateEnemies(dt, playerPos, arena);
        break;
      }

      case 'combat': {
        this.updateEnemies(dt, playerPos, arena);
        // M3:生存过载的增援属于本波,波次不能提前结算
        if (this.enemies.length === 0 && !this.mission.blocksWaveEnd) {
          this.mission.endWave();
          this.phase = 'intermission';
          this.intermissionTimer = INTERMISSION_TIME;
          this.onWaveClear(this.wave);
        }
        break;
      }

      case 'idle':
        break;
    }

    // M3:任务事件推进(仅在战斗相关阶段)
    if (
      this.mission.isActive &&
      (this.phase === 'spawning' || this.phase === 'combat')
    ) {
      this.mission.update(dt, playerPos);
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

    // M3:悬赏猎杀判定(先于移除,保证精英引用有效)
    this.mission.notifyKill(enemy);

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
    this.mission.debugAbort();
    // M3:任务触发 — 每日挑战用「日期种子 ^ 波次」派生的独立 rng,完全可复现
    const missionRng =
      this.missionSeed !== null
        ? mulberry32((this.missionSeed ^ Math.imul(n, 2654435761)) >>> 0)
        : this.rng;
    const type = pickMission(n, this.lastMissionType, missionRng);
    if (type) {
      this.lastMissionType = type;
      this.mission.start(type, n);
      this.onMissionStart(type);
    }
  }

  /** 调试面板:清掉当前敌人并直接跳到第 n 波。 */
  debugStartWave(n: number): void {
    for (const e of [...this.enemies]) e.dispose();
    this.enemies = [];
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    this.projectiles = [];
    this.startWave(Math.max(1, Math.min(99, Math.floor(n))));
  }

  /** 调试面板:清空出场队列(进行中的任务静默终止,不弹失败)。 */
  debugClearQueue(): void {
    this.spawnQueue = [];
    this.mission.debugAbort();
    if (this.phase === 'spawning') this.phase = 'combat';
  }

  /** M3:普通波编队改为三幕节奏 — 前压(快)→喘息→主力(混编)→喘息→收尾(侧翼包抄)。
   * Boss 波保持原有均匀节奏。 */
  private buildWaveQueue(n: number): SpawnEntry[] {
    const shuffle = <T,>(arr: T[]): T[] => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(this.rng() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    if (n % 5 === 0) {
      const q: SpawnEntry[] = [
        { kind: 'boss', pause: 0, side: 'far' },
      ];
      const escorts = 2 + Math.floor(n / 5);
      for (let i = 0; i < escorts; i++) {
        q.push({
          kind: i % 2 === 0 ? 'scout' : 'grunt',
          pause: SPAWN_INTERVAL,
          side: 'far',
        });
      }
      return q;
    }

    const cm = this.mod?.countMul ?? 1;
    const gruntCount = Math.round((3 + n) * cm);
    const scoutCount = n >= 2 ? Math.round(Math.floor(n / 2) * cm) : 0;
    const tankCount = n >= 3 ? Math.round(Math.floor((n - 1) / 3) * cm) : 0;
    const kamikazeCount =
      (n >= 4 ? Math.round(Math.floor(n / 4) * cm) : 0) +
      (this.mod?.extraKamikaze ?? 0);
    const sentinelCount =
      n >= 5 ? Math.round(Math.floor(n / 4) * cm) : 0;
    const splitterCount =
      n >= 7 ? Math.round(Math.floor((n - 5) / 3) * cm) : 0;

    // 幕一「前压」:侦察兵抢节奏,配少量步枪兵
    const aGrunts = Math.ceil(gruntCount * 0.4);
    const groupA: EnemyKind[] = [];
    for (let i = 0; i < scoutCount; i++) groupA.push('scout');
    for (let i = 0; i < aGrunts; i++) groupA.push('grunt');
    shuffle(groupA);

    // 幕二「主力」:剩余步枪兵 + 坦克 + 狙击兵,每第三只走侧翼
    const groupB: EnemyKind[] = [];
    for (let i = aGrunts; i < gruntCount; i++) groupB.push('grunt');
    for (let i = 0; i < tankCount; i++) groupB.push('tank');
    for (let i = 0; i < sentinelCount; i++) groupB.push('sentinel');
    shuffle(groupB);

    // 幕三「收尾」:自爆/分裂交替从侧翼包抄
    const groupC: EnemyKind[] = [];
    for (let i = 0; i < kamikazeCount; i++) groupC.push('kamikaze');
    for (let i = 0; i < splitterCount; i++) groupC.push('splitter');
    shuffle(groupC);

    const q: SpawnEntry[] = [];
    groupA.forEach((kind, i) =>
      q.push({ kind, pause: i === 0 ? 0 : 0.32, side: 'far' })
    );
    groupB.forEach((kind, i) =>
      q.push({
        kind,
        // 幕间喘息 2 秒;主力内部偶尔小顿挫,更有压迫感
        pause: i === 0 ? 2.0 : i % 4 === 3 ? 1.0 : 0.6,
        side: i % 3 === 2 ? 'flank' : 'far',
      })
    );
    groupC.forEach((kind, i) =>
      q.push({
        kind,
        pause: i === 0 ? 1.6 : 0.45,
        side: i % 2 === 1 ? 'flank' : 'far',
      })
    );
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
    const entry = this.spawnQueue.shift();
    if (!entry) return;
    const enemy = this.spawnEnemyAt(entry.side, this.buildStats(entry.kind, this.wave), spawnPoints);
    this.enemies.push(enemy);
  }

  /** M3:按出生策略生成敌人 — far=最远出生点,flank=最近出生点(近身包抄)。 */
  private spawnEnemyAt(
    side: 'far' | 'flank',
    stats: EnemyStats,
    spawnPoints: THREE.Vector3[]
  ): Enemy {
    let best = spawnPoints[0];
    let bestDist = side === 'far' ? -1 : Infinity;
    for (const p of spawnPoints) {
      const d = Math.hypot(p.x - this.lastPlayerX, p.z - this.lastPlayerZ);
      if (side === 'far' ? d > bestDist : d < bestDist) {
        bestDist = d;
        best = p;
      }
    }
    const enemy = new Enemy(best, stats);
    enemy.group.traverse((obj) => {
      obj.userData.enemy = enemy;
    });
    this.scene.add(enemy.group);
    return enemy;
  }

  /** M3:任务系统生成入口 — 用当前出生点策略生成指定属性敌人。 */
  private spawnAtFarthest(stats: EnemyStats): Enemy {
    const points = this.arenaRef?.spawnPoints ?? [new THREE.Vector3(0, 0, -17)];
    const enemy = this.spawnEnemyAt('far', stats, points);
    this.enemies.push(enemy);
    return enemy;
  }

  /** M3:范围伤害(能量桶爆炸),波及的敌人按玩家击杀结算。 */
  damageArea(pos: THREE.Vector3, radius: number, damage: number): void {
    for (const e of [...this.enemies]) {
      const d = Math.hypot(
        e.group.position.x - pos.x,
        e.group.position.z - pos.z
      );
      if (d < radius + e.stats.radius) this.applyDamage(e, damage);
    }
  }

  /** M3:在指定位置投放积分掉落(能量桶奖励)。 */
  dropCredits(pos: THREE.Vector3, value: number): void {
    this.spawnDrop('credit', value, pos);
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