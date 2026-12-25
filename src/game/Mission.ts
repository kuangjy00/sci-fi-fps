import * as THREE from 'three';
import { Enemy, EnemyStats, EnemyKind } from './Enemy';

export type MissionType = 'bounty' | 'domination' | 'survival';

/** 任务元信息:名称/描述/HUD 与信标颜色。 */
export const MISSION_META: Record<
  MissionType,
  { name: string; desc: string; color: number; css: string }
> = {
  bounty: {
    name: '悬赏猎杀',
    desc: '在限时内消灭高价值精英目标',
    color: 0xffd166,
    css: '#ffd166',
  },
  domination: {
    name: '数据上传',
    desc: '占领中枢站点并保持在内完成上传',
    color: 0x7df3ff,
    css: '#7df3ff',
  },
  survival: {
    name: '生存过载',
    desc: '在过载洪峰中存活到倒计时结束',
    color: 0xff5d7a,
    css: '#ff5d7a',
  },
};

const MISSION_ORDER: MissionType[] = ['bounty', 'domination', 'survival'];

/** M3:数据上传站点半径(场地中枢)。 */
export const DOMINATION_RADIUS = 3.2;

/** M3:任务触发 — 第 2 波起每个偶数非 Boss 波触发,类型轮换不重复。
 * rng 由调用方按「每日种子 + 波次」派生,保证每日挑战可复现。 */
export function pickMission(
  wave: number,
  lastType: MissionType | null,
  rng: () => number
): MissionType | null {
  if (wave < 2 || wave % 5 === 0 || wave % 2 !== 0) return null;
  const pool = MISSION_ORDER.filter((t) => t !== lastType);
  return pool[Math.floor(rng() * pool.length)];
}

export interface MissionHooks {
  /** 用当前波次的敌人数值模板构造属性(含波次修饰符)。 */
  buildStats(kind: EnemyKind, wave: number): EnemyStats;
  /** 在离玩家最远的出生点生成一名敌人,返回实例。 */
  spawnEnemy(stats: EnemyStats): Enemy;
  /** 移除一名敌人(悬赏失败时精英离场)。 */
  removeEnemy(e: Enemy): void;
}

export interface MissionEndInfo {
  type: MissionType;
  success: boolean;
  reason: string;
}

/** 每帧供 HUD/雷达消费的任务快照。 */
export interface MissionSnapshot {
  type: MissionType;
  name: string;
  desc: string;
  color: string;
  /** 进度条比例:数据上传=上传进度,其余=剩余时间比例(倒数)。 */
  frac: number;
  sub: string;
  target: { x: number; z: number } | null;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

/** M3:波内任务事件状态机。
 * 失败/中止只影响任务本身,永远不阻塞波次推进(生存过载除外——它是波次的一部分)。 */
export class MissionSystem {
  private scene: THREE.Scene;
  private hooks: MissionHooks;

  onEnd: (info: MissionEndInfo) => void = () => {};

  private active = false;
  private type: MissionType = 'bounty';
  private wave = 0;
  private duration = 0;
  private timeLeft = 0;
  private elapsed = 0;
  private progress = 0;
  private surgeStage = 0;
  private elite: Enemy | null = null;

  private beacon: THREE.Group | null = null;
  private fillMesh: THREE.Mesh | null = null;
  private markerMeshes: THREE.Object3D[] = [];
  private ownedGeo: (THREE.BufferGeometry | THREE.Material)[] = [];

  constructor(scene: THREE.Scene, hooks: MissionHooks) {
    this.scene = scene;
    this.hooks = hooks;
  }

  get isActive(): boolean {
    return this.active;
  }

  /** 生存过载的增援属于本波战斗的一部分,期间波次不能提前结算。 */
  get blocksWaveEnd(): boolean {
    return this.active && this.type === 'survival';
  }

  start(type: MissionType, wave: number): void {
    this.cleanup();
    this.active = true;
    this.type = type;
    this.wave = wave;
    this.elapsed = 0;
    this.surgeStage = 0;
    this.progress = 0;

    switch (type) {
      case 'bounty': {
        this.duration = 45;
        this.timeLeft = this.duration;
        const stats = this.hooks.buildStats('tank', wave);
        stats.hp = Math.round(stats.hp * 2.4);
        stats.speed = Math.min(stats.speed * 1.35, 3.4);
        stats.damage = Math.round(stats.damage * 1.2);
        stats.scale = 1.9;
        stats.radius = 1.25;
        this.elite = this.hooks.spawnEnemy(stats);
        this.attachEliteMarker();
        break;
      }
      case 'domination': {
        this.duration = 35;
        this.timeLeft = this.duration;
        this.buildDominationBeacon();
        break;
      }
      case 'survival': {
        this.duration = 25;
        this.timeLeft = this.duration;
        this.buildSurvivalBeacon();
        break;
      }
    }
  }

  update(dt: number, playerPos: THREE.Vector3): void {
    if (!this.active) return;
    this.elapsed += dt;
    this.timeLeft -= dt;

    switch (this.type) {
      case 'bounty': {
        this.animateMarker(dt);
        if (this.timeLeft <= 0) {
          if (this.elite) this.hooks.removeEnemy(this.elite);
          this.finish(false, '目标已逃脱');
        }
        break;
      }
      case 'domination': {
        const inZone =
          Math.hypot(playerPos.x, playerPos.z) < DOMINATION_RADIUS;
        this.progress += (inZone ? 0.13 : -0.05) * dt;
        this.progress = clamp01(this.progress);
        if (this.fillMesh) {
          this.fillMesh.scale.setScalar(Math.max(0.001, this.progress));
        }
        if (this.progress >= 1) {
          this.finish(true, '数据上传完成');
        } else if (this.timeLeft <= 0) {
          this.finish(false, '上传超时');
        }
        break;
      }
      case 'survival': {
        this.runSurge(this.elapsed);
        if (this.timeLeft <= 0) {
          this.finish(true, '扛过过载洪峰');
        }
        break;
      }
    }

    this.animateBeacon();
  }

  /** 击杀回调:悬赏精英被消灭即任务成功(任何伤害来源都走这条路径)。 */
  notifyKill(enemy: Enemy): void {
    if (!this.active || this.type !== 'bounty' || enemy !== this.elite) return;
    this.finish(true, '精英目标已消灭');
  }

  /** 波次正常结束:仍未完成的任务按失败中止(不发奖励,不卡波)。 */
  endWave(): void {
    if (!this.active) return;
    this.finish(false, '波次结束', true);
  }

  /** 调试清场:静默终止任务,不弹失败提示。 */
  debugAbort(): void {
    if (!this.active) return;
    this.finish(false, '调试终止', true);
  }

  private runSurge(elapsed: number): void {
    // 三段增援,压力逐步升级
    const stages: { t: number; spawns: [EnemyKind, number][] }[] = [
      { t: 2, spawns: [['scout', 3]] },
      { t: 9, spawns: [['kamikaze', 1], ['scout', 2]] },
      { t: 16, spawns: [['scout', 2], ['kamikaze', 1]] },
    ];
    while (
      this.surgeStage < stages.length &&
      elapsed >= stages[this.surgeStage].t
    ) {
      const stage = stages[this.surgeStage];
      this.surgeStage++;
      for (const [kind, count] of stage.spawns) {
        for (let i = 0; i < count; i++) {
          const s = this.hooks.buildStats(kind, this.wave);
          if (kind === 'scout') {
            s.hp = Math.round(s.hp * 0.9);
            s.speed = Math.min(s.speed * 1.5, 6.5);
            s.damage = Math.round(s.damage * 1.1);
          } else {
            s.speed = Math.min(s.speed * 1.35, 6);
          }
          this.hooks.spawnEnemy(s);
        }
      }
    }
  }

  private finish(success: boolean, reason: string, silent = false): void {
    const info: MissionEndInfo = { type: this.type, success, reason };
    this.cleanup();
    this.active = false;
    if (!silent) this.onEnd(info);
  }

  private cleanup(): void {
    if (this.beacon) {
      this.scene.remove(this.beacon);
      this.beacon = null;
    }
    this.fillMesh = null;
    for (const m of this.markerMeshes) m.removeFromParent();
    this.markerMeshes = [];
    for (const d of this.ownedGeo) d.dispose();
    this.ownedGeo = [];
    this.elite = null;
  }

  private track<T extends THREE.BufferGeometry | THREE.Material>(d: T): T {
    this.ownedGeo.push(d);
    return d;
  }

  // ---------- 世界信标 ----------

  /** 悬赏精英头顶的金色追踪环。 */
  private attachEliteMarker(): void {
    if (!this.elite) return;
    const ringGeo = this.track(new THREE.TorusGeometry(0.85, 0.05, 8, 32));
    const ringMat = this.track(
      new THREE.MeshBasicMaterial({
        color: MISSION_META.bounty.color,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.12;
    this.elite.group.add(ring);

    const gemGeo = this.track(new THREE.OctahedronGeometry(0.22));
    const gem = new THREE.Mesh(gemGeo, ringMat);
    gem.position.y = 2.4;
    this.elite.group.add(gem);

    this.markerMeshes = [ring, gem];
  }

  /** 数据上传:中枢环形站点 + 进度填充 + 光柱。 */
  private buildDominationBeacon(): void {
    const g = new THREE.Group();
    const ringMat = this.track(
      new THREE.MeshBasicMaterial({
        color: MISSION_META.domination.color,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const ring = new THREE.Mesh(
      this.track(new THREE.RingGeometry(DOMINATION_RADIUS - 0.2, DOMINATION_RADIUS, 48)),
      ringMat
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    g.add(ring);

    const fillMat = this.track(
      new THREE.MeshBasicMaterial({
        color: 0x54ff9f,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const fill = new THREE.Mesh(
      this.track(new THREE.CircleGeometry(DOMINATION_RADIUS - 0.3, 40)),
      fillMat
    );
    fill.rotation.x = -Math.PI / 2;
    fill.position.y = 0.04;
    g.add(fill);
    this.fillMesh = fill;

    const pillarMat = this.track(
      new THREE.MeshBasicMaterial({
        color: MISSION_META.domination.color,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const pillar = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.35, 0.55, 7, 12, 1, true)),
      pillarMat
    );
    pillar.position.y = 3.5;
    g.add(pillar);

    this.beacon = g;
    this.scene.add(g);
  }

  /** 生存过载:中枢红色脉冲信标。 */
  private buildSurvivalBeacon(): void {
    const g = new THREE.Group();
    const mat = this.track(
      new THREE.MeshBasicMaterial({
        color: MISSION_META.survival.color,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const ring = new THREE.Mesh(
      this.track(new THREE.RingGeometry(2.0, 2.3, 40)),
      mat
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    g.add(ring);

    const pillarMat = this.track(
      new THREE.MeshBasicMaterial({
        color: MISSION_META.survival.color,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const pillar = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.3, 0.5, 6, 12, 1, true)),
      pillarMat
    );
    pillar.position.y = 3;
    g.add(pillar);

    this.beacon = g;
    this.scene.add(g);
  }

  private animateMarker(dt: number): void {
    for (const m of this.markerMeshes) m.rotation.z += dt * 2.2;
  }

  private animateBeacon(): void {
    if (!this.beacon) return;
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.012);
    for (const child of this.beacon.children) {
      const mesh = child as THREE.Mesh;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      if (mesh === this.fillMesh) continue;
      mat.opacity = Math.min(0.9, mat.opacity * 0.92 + (0.35 + 0.4 * pulse) * 0.08);
    }
  }

  /** HUD/雷达消费的任务快照。 */
  snapshot(): MissionSnapshot | null {
    if (!this.active) return null;
    const meta = MISSION_META[this.type];
    let frac = 1;
    let sub = '';
    if (this.type === 'domination') {
      frac = this.progress;
      sub = `上传 ${Math.floor(this.progress * 100)}%`;
    } else {
      frac = clamp01(this.timeLeft / this.duration);
      sub = `剩余 ${Math.max(0, Math.ceil(this.timeLeft))}s`;
    }
    let target: { x: number; z: number } | null = null;
    if (this.type === 'bounty' && this.elite) {
      target = {
        x: this.elite.group.position.x,
        z: this.elite.group.position.z,
      };
    } else if (this.type !== 'bounty') {
      target = { x: 0, z: 0 };
    }
    return {
      type: this.type,
      name: meta.name,
      desc: meta.desc,
      color: meta.css,
      frac,
      sub,
      target,
    };
  }
}