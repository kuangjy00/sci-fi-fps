/** A1:波次清除后的 roguelite 三选一强化。 */
export interface BuffDef {
  id: string;
  name: string;
  desc: string;
  icon: string;
}

export const BUFF_DEFS: BuffDef[] = [
  { id: 'damage', name: '火力模组', desc: '所有武器伤害 +12%,可叠加', icon: '🔥' },
  { id: 'rate', name: '超频芯片', desc: '射速 +8%,可叠加', icon: '⚙️' },
  { id: 'crit', name: '暴击核心', desc: '暴击率 +15%(暴击 ×2),可叠加', icon: '🎯' },
  { id: 'closeheal', name: '战斗续行', desc: '近距离击杀回复 +6 生命,可叠加', icon: '❤️' },
  { id: 'speed', name: '轻量框架', desc: '移动速度 +8%,可叠加', icon: '👟' },
  { id: 'reload', name: '快枪手', desc: '换弹速度 +25%,可叠加', icon: '🔄' },
  { id: 'dash', name: '缩短冷却', desc: '冲刺冷却 -20%,可叠加', icon: '💨' },
  { id: 'drop', name: '拾荒者', desc: '敌人掉落率 +60%,可叠加', icon: '📦' },
  { id: 'combo', name: '节奏大师', desc: '连杀窗口 +1.5 秒,可叠加', icon: '🎵' },
  { id: 'waveclear', name: '波次赏金', desc: '波次清除奖励 +50%,可叠加', icon: '💰' },
  { id: 'maxhp', name: '强化装甲', desc: '生命上限 +20,并立即回复 20', icon: '🛡️' },
  { id: 'magnet', name: '磁力核心', desc: '拾取范围 +60%,可叠加', icon: '🧲' },
];

export function pickDraftCards(count: number): BuffDef[] {
  const pool = [...BUFF_DEFS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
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

/** 第 1 波与 BOSS 波不加修饰符;不与上一波重复。 */
export function pickWaveModifier(wave: number, lastId: string): WaveModifier | null {
  if (wave < 2 || wave % 5 === 0) return null;
  const pool = WAVE_MODIFIERS.filter((m) => m.id !== lastId);
  return pool[Math.floor(Math.random() * pool.length)];
}