/** M4:强化流派 — 雷暴/熔毁/相位,凑齐模块数即激活协同。 */
export type SchoolId = 'volt' | 'melt' | 'phase';

export const SCHOOL_META: Record<
  SchoolId,
  { name: string; icon: string; color: string }
> = {
  volt: { name: '雷暴', icon: '⚡', color: '#7df3ff' },
  melt: { name: '熔毁', icon: '🔥', color: '#ff8c42' },
  phase: { name: '相位', icon: '💠', color: '#6ff7d2' },
};

/** A1:波次清除后的自动强化模块(带流派标签与抽取权重)。 */
export interface BuffDef {
  id: string;
  name: string;
  desc: string;
  icon: string;
  /** M4:所属流派(null=通用)。 */
  school: SchoolId | null;
  /** M4:抽取基础权重。 */
  weight: number;
}

export const BUFF_DEFS: BuffDef[] = [
  { id: 'damage', name: '火力模组', desc: '所有武器伤害 +12%,可叠加', icon: '🔥', school: 'melt', weight: 3 },
  { id: 'rate', name: '超频芯片', desc: '射速 +8%,可叠加', icon: '⚙️', school: 'volt', weight: 3 },
  { id: 'crit', name: '暴击核心', desc: '暴击率 +15%(暴击 ×2),可叠加', icon: '🎯', school: 'phase', weight: 3 },
  { id: 'closeheal', name: '战斗续行', desc: '近距离击杀回复 +6 生命,可叠加', icon: '❤️', school: 'melt', weight: 3 },
  { id: 'speed', name: '轻量框架', desc: '移动速度 +8%,可叠加', icon: '👟', school: 'phase', weight: 3 },
  { id: 'reload', name: '快枪手', desc: '换弹速度 +25%,可叠加', icon: '🔄', school: 'volt', weight: 3 },
  { id: 'dash', name: '缩短冷却', desc: '冲刺冷却 -20%,可叠加', icon: '💨', school: 'phase', weight: 3 },
  { id: 'drop', name: '拾荒者', desc: '敌人掉落率 +60%,可叠加', icon: '📦', school: null, weight: 2 },
  { id: 'combo', name: '节奏大师', desc: '连杀窗口 +1.5 秒,可叠加', icon: '🎵', school: null, weight: 2 },
  { id: 'waveclear', name: '波次赏金', desc: '波次清除奖励 +50%,可叠加', icon: '💰', school: 'melt', weight: 3 },
  { id: 'maxhp', name: '强化装甲', desc: '生命上限 +20,并立即回复 20', icon: '🛡️', school: null, weight: 2 },
  { id: 'magnet', name: '磁力核心', desc: '拾取范围 +60%,可叠加', icon: '🧲', school: 'volt', weight: 3 },
];

/** M4:协同定义 — 同流派模块总数达到阈值即永久激活。 */
export interface SynergyDef {
  id: string;
  school: SchoolId;
  name: string;
  desc: string;
  icon: string;
  threshold: number;
}

export const SYNERGY_DEFS: SynergyDef[] = [
  {
    id: 'chain',
    school: 'volt',
    name: '雷暴连锁',
    desc: '命中有 25% 几率放出电弧,连锁弹跳至多 3 个敌人',
    icon: '⚡',
    threshold: 4,
  },
  {
    id: 'meltdown',
    school: 'melt',
    name: '熔毁爆破',
    desc: '每命中 6 次引发熔毁爆炸并点燃范围内敌人',
    icon: '🔥',
    threshold: 4,
  },
  {
    id: 'phase',
    school: 'phase',
    name: '相位猎手',
    desc: '冲刺后 3 秒/4 发进入相位:暴击率 +50% 且暴击 ×3',
    icon: '💠',
    threshold: 4,
  },
];

/** M4:各流派当前模块总数(由已获强化记录派生)。 */
export function schoolTotals(
  buffs: Record<string, number>
): Record<SchoolId, number> {
  const totals: Record<SchoolId, number> = { volt: 0, melt: 0, phase: 0 };
  for (const def of BUFF_DEFS) {
    if (def.school) totals[def.school] += buffs[def.id] ?? 0;
  }
  return totals;
}

/** 波次清除后自动随机发放一个强化(不打断游玩节奏)。 */
export function randomBuff(rng: () => number): BuffDef {
  const pool = BUFF_DEFS.reduce((s, d) => s + d.weight, 0);
  let roll = rng() * pool;
  for (const def of BUFF_DEFS) {
    roll -= def.weight;
    if (roll < 0) return def;
  }
  return BUFF_DEFS[BUFF_DEFS.length - 1];
}

/**
 * M4:带流派倾向的加权发放。
 * - 某流派已有 ≥2 件时该流派权重 ×2.5(加速成型);
 * - forceSchool 非空时无视权重在该流派内均匀抽取(保底用)。
 */
export function pickWeightedBuff(
  rng: () => number,
  totals: Record<SchoolId, number>,
  forceSchool: SchoolId | null
): BuffDef {
  if (forceSchool) {
    const pool = BUFF_DEFS.filter((d) => d.school === forceSchool);
    return pool[Math.floor(rng() * pool.length)];
  }
  const weightOf = (d: BuffDef): number =>
    d.school && totals[d.school] >= 2 ? d.weight * 2.5 : d.weight;
  const pool = BUFF_DEFS.reduce((s, d) => s + weightOf(d), 0);
  let roll = rng() * pool;
  for (const def of BUFF_DEFS) {
    roll -= weightOf(def);
    if (roll < 0) return def;
  }
  return BUFF_DEFS[BUFF_DEFS.length - 1];
}

/** 字符串 → 32 位种子(每日挑战用)。 */
export function hashString(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** mulberry32:轻量确定性伪随机数生成器。 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 本地日期键,如 2026-12-26。 */
export function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

/** A2:波次随机修饰符,代价与奖励成对出现。 */
export interface WaveModifier {
  id: string;
  name: string;
  desc: string;
  hpMul: number;
  speedMul: number;
  damageMul: number;
  rewardMul: number;
  countMul: number;
  dropMul: number;
  extraKamikaze: number;
}

export const WAVE_MODIFIERS: WaveModifier[] = [
  {
    id: 'swift',
    name: '疾行',
    desc: '敌人移速 +30% · 奖励 +30%',
    hpMul: 1,
    speedMul: 1.3,
    damageMul: 1,
    rewardMul: 1.3,
    countMul: 1,
    dropMul: 1.3,
    extraKamikaze: 0,
  },
  {
    id: 'ironwall',
    name: '铁壁',
    desc: '敌人生命 +40% · 奖励 +30%',
    hpMul: 1.4,
    speedMul: 1,
    damageMul: 1,
    rewardMul: 1.3,
    countMul: 1,
    dropMul: 1.3,
    extraKamikaze: 0,
  },
  {
    id: 'deadly',
    name: '致命',
    desc: '敌人伤害 +50% · 奖励 +50%',
    hpMul: 1,
    speedMul: 1,
    damageMul: 1.5,
    rewardMul: 1.5,
    countMul: 1,
    dropMul: 1.5,
    extraKamikaze: 0,
  },
  {
    id: 'bounty',
    name: '赏金',
    desc: '奖励 +60%',
    hpMul: 1,
    speedMul: 1,
    damageMul: 1,
    rewardMul: 1.6,
    countMul: 1,
    dropMul: 1.6,
    extraKamikaze: 0,
  },
  {
    id: 'swarm',
    name: '虫群',
    desc: '敌人数量 +50% · 生命 -25% · 奖励 +40%',
    hpMul: 0.75,
    speedMul: 1,
    damageMul: 1,
    rewardMul: 1.4,
    countMul: 1.5,
    dropMul: 1.4,
    extraKamikaze: 0,
  },
  {
    id: 'heavy',
    name: '重甲',
    desc: '敌人生命 +60% · 移速 -20% · 奖励 +40%',
    hpMul: 1.6,
    speedMul: 0.8,
    damageMul: 1,
    rewardMul: 1.4,
    countMul: 1,
    dropMul: 1.4,
    extraKamikaze: 0,
  },
  {
    id: 'sappers',
    name: '爆破小组',
    desc: '额外自爆兵入场 · 奖励 +30%',
    hpMul: 1,
    speedMul: 1,
    damageMul: 1,
    rewardMul: 1.3,
    countMul: 1,
    dropMul: 1.3,
    extraKamikaze: 3,
  },
];

/** 第 1 波与 BOSS 波不加修饰符;不与上一波重复。rng 可注入以实现每日挑战确定性。 */
export function pickWaveModifier(
  wave: number,
  lastId: string,
  rng: () => number = Math.random
): WaveModifier | null {
  if (wave < 2 || wave % 5 === 0) return null;
  const pool = WAVE_MODIFIERS.filter((m) => m.id !== lastId);
  return pool[Math.floor(rng() * pool.length)];
}