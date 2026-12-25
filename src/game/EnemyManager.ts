import * as THREE from 'three';
import {
  Enemy,
  EnemyCallbacks,
  EnemyKind,
  EnemyStats,
  ENEMY_GLOW,
  EliteAffix,
} from './Enemy';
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

/** M3:编队出场条目 — pause 为该敌前的停顿(制造喘息/爆发节奏),side 决定包抄方向。
 * M5:elite 为精英词缀(限量转换,不增加总数)。 */
interface SpawnEntry {
  kind: EnemyKind;
  pause: number;
  side: 'far' | 'flank';
  elite?: EliteAffix;
}

/** M5:锁定激光演出状态。 */
interface LaserState {
  boss: Enemy;
  target: THREE.Vector3;
  t: number;
  firing: boolean;
  hitDone: boolean;
  line: THREE.Mesh;
  beam: THREE.Mesh | null;
}

/** M5:轨道轰炸演出状态。 */
interface OrbitalState {
  points: THREE.Vector3[];
  damage: number;
  t: number;
  rings: THREE.Mesh[];
  strikeLeft: number;
  strikeTimer: number;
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
  /** M5:精英词缀(普通敌人为 null,雷达用词缀色区分)。 */
  elite: EliteAffix | null;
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
  onEnemyKilled: (
    kind: EnemyKind,
    wave: number,
    pos: THREE.Vector3,
    affix: EliteAffix | null
  ) => void = () => {};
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
  /** M5:BOSS 阶段切换(2/3)。 */
  onBossPhase: (phase: number) => void = () => {};
  /** M5:精英敌人登场。 */
  onEliteSpawn: (affix: EliteAffix) => void = () => {};
  /** M5:BOSS 特殊攻击预警(laser/orbital)。 */
  onBossWarn: (kind: 'laser' | 'orbital') => void = () => {};
  /** M5:护盾体破盾。 */
  onShieldBreak: (pos: THREE.Vector3) => void = () => {};
  /** M5:激光进入发射段。 */
  onLaserFire: () => void = () => {};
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
  /** M5:BOSS 特殊攻击演出状态(同类同时只允许一个)。 */
  private laser: LaserState | null = null;
  private orbital: OrbitalState | null = null;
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
    phaseShift: (_boss, phase) => {
      this.onBossPhase(phase);
    },
    bossAttack: (boss, kind) => this.startBossSpecial(boss, kind),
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
      elite: e.affix,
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
    this.cancelBossSpecials();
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

    // M5:BOSS 特殊攻击演出(预警线/轰炸圈)始终推进到结算完毕
    this.updateLaser(dt, playerPos);
    this.updateOrbital(dt);

    this.updateProjectiles(dt, playerPos, arena.obstacles);
    this.updateDrops(dt, playerPos);
  }

  applyDamage(enemy: Enemy, damage: number): boolean {
    const dead = enemy.hit(damage);
    // M5:护盾刚被击破 — 蓝色碎盾反馈(未致死也会触发)
    if (enemy.consumeShieldBreak()) {
      const p = enemy.group.position.clone();
      const chest = new THREE.Vector3(p.x, 1.1, p.z);
      this.effects.addRing(p, 0x44aaff, 2.4);
      this.effects.addSparks(chest, 0x44aaff, 10);
      this.onShieldBreak(chest);
    }
    if (!dead) return false;

    const kind = enemy.kind;
    const pos = enemy.group.position.clone();
    const stats = enemy.stats;
    const affix = enemy.affix;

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
    this.maybeDrop(pos, kind, affix);
    this.onEnemyKilled(kind, this.wave, pos, affix);

    if (kind === 'kamikaze') {
      // 被击毁时也会爆炸,近身击杀有风险
      this.explodeAt(pos, stats, 0.6);
    }
    if (affix === 'volatile') {
      // M5:爆裂词缀 — 死亡引爆,贴脸补枪有风险
      this.explodeAt(
        pos,
        { ...stats, explodeRadius: 2.8 },
        0.85
      );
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
    this.cancelBossSpecials();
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

    // M5:精英词缀 — 第 3 波起限量把主力/收尾中的普通单位转换为精英变体,
    // 不增加敌人总数;自爆兵已有死亡爆炸,不再叠加爆裂词缀。
    if (n >= 3) {
      const budget = Math.min(1 + Math.floor((n - 3) / 4), 3);
      const groupAEnd = groupA.length;
      const allKinds = [...groupA, ...groupB, ...groupC];
      const eligible: number[] = [];
      for (let i = groupAEnd; i < allKinds.length; i++) {
        if (allKinds[i] !== 'kamikaze') eligible.push(i);
      }
      shuffle(eligible);
      const affixPool: EliteAffix[] = ['frenzy', 'bulwark', 'volatile'];
      shuffle(affixPool);
      for (let i = 0; i < Math.min(budget, eligible.length); i++) {
        q[eligible[i]].elite = affixPool[i % affixPool.length];
      }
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
    const entry = this.spawnQueue.shift();
    if (!entry) return;
    const enemy = this.spawnEnemyAt(
      entry.side,
      this.buildStats(entry.kind, this.wave),
      spawnPoints,
      entry.elite ?? null
    );
    this.enemies.push(enemy);
    if (enemy.affix) this.onEliteSpawn(enemy.affix);
  }

  /** M3:按出生策略生成敌人 — far=最远出生点,flank=最近出生点(近身包抄)。 */
  private spawnEnemyAt(
    side: 'far' | 'flank',
    stats: EnemyStats,
    spawnPoints: THREE.Vector3[],
    affix: EliteAffix | null = null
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
    const enemy = new Enemy(best, stats, affix);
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
    // M5:BOSS 死亡立即收起激光演出(轨道轰炸已呼叫到天基,照常落地)
    if (enemy.kind === 'boss' && this.laser?.boss === enemy) {
      this.clearLaser();
    }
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

  // ---------------- M5:BOSS 特殊攻击演出 ----------------

  private enemyEye(boss: Enemy): THREE.Vector3 {
    const p = boss.group.position;
    return new THREE.Vector3(p.x, 1.6 * boss.stats.scale, p.z);
  }

  /** 把单位高度圆柱网格摆到 a→b 线段上。 */
  private setSegment(
    mesh: THREE.Mesh,
    a: THREE.Vector3,
    b: THREE.Vector3
  ): void {
    const up = new THREE.Vector3(0, 1, 0);
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    if (len < 0.01) return;
    mesh.position.copy(a).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(up, dir.normalize());
    mesh.scale.set(1, len, 1);
  }

  /** BOSS 请求特殊攻击:同类演出同时只允许一个,返回是否受理。 */
  private startBossSpecial(
    boss: Enemy,
    kind: 'laser' | 'orbital'
  ): boolean {
    if (boss.hp <= 0) return false;
    if (kind === 'laser') {
      if (this.laser) return false;
      const eye = this.enemyEye(boss);
      // 预警终点锁定施放瞬间的玩家位置,给走位留出反应窗口
      const target = new THREE.Vector3(this.lastPlayerX, eye.y, this.lastPlayerZ);
      const line = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 1, 4, 1, true),
        new THREE.MeshBasicMaterial({
          color: 0xff3344,
          transparent: true,
          opacity: 0.5,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      this.scene.add(line);
      this.laser = {
        boss,
        target,
        t: 1.3,
        firing: false,
        hitDone: false,
        line,
        beam: null,
      };
      this.onBossWarn('laser');
      return true;
    }

    if (this.orbital) return false;
    const n = boss.bossPhase >= 3 ? 5 : 3;
    const limit = ARENA_HALF - 2.5;
    const clamp = (v: number): number => Math.max(-limit, Math.min(limit, v));
    const cx = clamp(this.lastPlayerX);
    const cz = clamp(this.lastPlayerZ);
    const points: THREE.Vector3[] = [new THREE.Vector3(cx, 0, cz)];
    for (let i = 1; i < n; i++) {
      const ang = this.rng() * Math.PI * 2;
      const r = 3 + this.rng() * 4.5;
      points.push(
        new THREE.Vector3(
          clamp(cx + Math.cos(ang) * r),
          0,
          clamp(cz + Math.sin(ang) * r)
        )
      );
    }
    const rings: THREE.Mesh[] = [];
    for (const p of points) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(2.2, 2.6, 32),
        new THREE.MeshBasicMaterial({
          color: 0xff2244,
          transparent: true,
          opacity: 0.7,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(p.x, 0.05, p.z);
      this.scene.add(ring);
      rings.push(ring);
    }
    this.orbital = {
      points,
      damage: Math.round(boss.stats.damage * 1.15),
      t: 1.7,
      rings,
      strikeLeft: points.length,
      strikeTimer: 0,
    };
    this.onBossWarn('orbital');
    return true;
  }

  private updateLaser(dt: number, playerPos: THREE.Vector3): void {
    const st = this.laser;
    if (!st) return;
    const eye = this.enemyEye(st.boss);
    st.t -= dt;

    if (!st.firing) {
      // 预警段:细红线从 BOSS 指向锁定终点,脉动提醒
      const lineMat = st.line.material as THREE.MeshBasicMaterial;
      this.setSegment(st.line, eye, st.target);
      lineMat.opacity = 0.3 + 0.3 * Math.abs(Math.sin(performance.now() * 0.02));
      if (st.t <= 0) {
        // 进入发射段:换粗光束,方向锁定为预警终点
        st.firing = true;
        st.t = 0.55;
        st.line.visible = false;
        const dir = new THREE.Vector3().subVectors(st.target, eye);
        dir.y = 0;
        dir.normalize();
        st.beam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, 1, 6, 1, true),
          new THREE.MeshBasicMaterial({
            color: 0xff4455,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        this.scene.add(st.beam);
        this.setSegment(st.beam, eye, eye.clone().addScaledVector(dir, 40));
        this.effects.addSparks(eye, 0xff4455, 6);
        this.onLaserFire();
      }
      return;
    }

    // 发射段:光束跟随 BOSS 朝向锁定方向;走廊内单次命中
    const dir = new THREE.Vector3().subVectors(st.target, eye);
    dir.y = 0;
    const len = dir.length();
    dir.normalize();
    if (st.beam) {
      this.setSegment(st.beam, eye, eye.clone().addScaledVector(dir, 40));
    }
    if (!st.hitDone && len > 0.5) {
      const toPx = playerPos.x - eye.x;
      const toPz = playerPos.z - eye.z;
      const proj = toPx * dir.x + toPz * dir.z;
      if (proj > 0 && proj < len + 1.5) {
        const perp = Math.abs(toPx * dir.z - toPz * dir.x);
        if (perp < 1.0) {
          st.hitDone = true;
          this.onPlayerDamage(Math.round(st.boss.stats.damage * 1.2));
          this.effects.addSparks(playerPos.clone().setY(1.2), 0xff4455, 8);
        }
      }
    }
    if (st.t <= 0) this.clearLaser();
  }

  private clearLaser(): void {
    const st = this.laser;
    if (!st) return;
    for (const m of [st.line, st.beam]) {
      if (!m) continue;
      this.scene.remove(m);
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
    this.laser = null;
  }

  private updateOrbital(dt: number): void {
    const st = this.orbital;
    if (!st) return;
    st.t -= dt;

    if (st.t > 0) {
      // 预警段:红圈脉动并略微收缩,提示安全区在圈外
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.015);
      const shrink = 1 - 0.12 * (1 - Math.max(0, st.t) / 1.7);
      for (const r of st.rings) {
        (r.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.45 * pulse;
        r.scale.setScalar(shrink);
      }
      return;
    }

    // 落地段:依次引爆(间隔 0.14 秒),圈内玩家按距离结算伤害
    st.strikeTimer -= dt;
    if (st.strikeLeft > 0 && st.strikeTimer <= 0) {
      st.strikeTimer = 0.14;
      const p = st.points[st.points.length - st.strikeLeft];
      st.strikeLeft--;
      this.effects.addExplosion(new THREE.Vector3(p.x, 1, p.z), 2.6);
      this.effects.addRing(p, 0xff3344, 3.4);
      const radius = 3.0;
      const d = Math.hypot(p.x - this.lastPlayerX, p.z - this.lastPlayerZ);
      if (d < radius) {
        const t = 1 - d / radius;
        this.onPlayerDamage(Math.round(st.damage * (0.55 + 0.45 * t)));
      }
      this.onExplosion(0.5);
    }
    if (st.strikeLeft <= 0) this.clearOrbital();
  }

  private clearOrbital(): void {
    const st = this.orbital;
    if (!st) return;
    for (const r of st.rings) {
      this.scene.remove(r);
      r.geometry.dispose();
      (r.material as THREE.Material).dispose();
    }
    this.orbital = null;
  }

  private cancelBossSpecials(): void {
    this.clearLaser();
    this.clearOrbital();
  }

  private maybeDrop(
    pos: THREE.Vector3,
    kind: EnemyKind,
    affix: EliteAffix | null = null
  ): void {
    if (kind === 'boss') {
      this.spawnDrop('health', 50, pos);
      this.spawnDrop('credit', 300, pos);
      return;
    }
    const dm = (this.mod?.dropMul ?? 1) * this.dropBonusMul;
    if (affix) {
      // M5:精英必掉高价值积分,另有较高几率掉生命
      this.spawnDrop(
        'credit',
        Math.round((90 + this.wave * 9) * dm),
        pos
      );
      if (this.rng() < 0.3) this.spawnDrop('health', 20, pos);
      return;
    }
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