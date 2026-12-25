export interface WeaponDef {
  id: string;
  name: string;
  desc: string;
  cost: number;
  damage: number;
  pellets: number;
  spread: number;
  moveSpreadMul: number;
  fireInterval: number;
  magSize: number;
  reloadTime: number;
  recoil: number;
  color: number;
  /** 商店解锁该武器所需的波次。 */
  unlockWave: number;
  /** 每发增加的扩散(连射精度下降),随时间衰减。 */
  bloom?: number;
  /** 单发最多穿透的敌人数。 */
  pierce?: number;
  /** 伤害衰减:start 内满伤,到 end 线性降到 min。 */
  falloff?: { start: number; end: number; min: number };
  /** M4:武器进化节点 — 达到等级后开火表现发生可见变化。 */
  evolve?: { level: number; name: string; desc: string };
}

export const WEAPON_DEFS: WeaponDef[] = [
  {
    id: 'rifle',
    name: '突击步枪',
    desc: '制式能量步枪,均衡可靠,任何流派的基础',
    cost: 0,
    damage: 12,
    pellets: 1,
    spread: 0.004,
    moveSpreadMul: 1,
    fireInterval: 0.11,
    magSize: 30,
    reloadTime: 1.9,
    recoil: 0.013,
    color: 0x2ee6c8,
    unlockWave: 1,
    bloom: 0.0008,
    evolve: {
      level: 3,
      name: '涌流模式',
      desc: '每第 4 发发射贯穿涌流弹,命中触发连锁闪电',
    },
  },
  {
    id: 'smg',
    name: '冲锋枪',
    desc: '射速极快,近距离压制力强;12 米外伤害衰减',
    cost: 600,
    damage: 8,
    pellets: 1,
    spread: 0.009,
    moveSpreadMul: 0.7,
    fireInterval: 0.06,
    magSize: 40,
    reloadTime: 1.6,
    recoil: 0.008,
    color: 0x38b6ff,
    unlockWave: 2,
    bloom: 0.0016,
    falloff: { start: 12, end: 30, min: 0.5 },
  },
  {
    id: 'shotgun',
    name: '霰弹枪',
    desc: '一次抛出 8 枚弹丸,近身毁灭性打击;8 米外明显衰减',
    cost: 1000,
    damage: 12,
    pellets: 8,
    spread: 0.05,
    moveSpreadMul: 1.2,
    fireInterval: 0.65,
    magSize: 8,
    reloadTime: 2.4,
    recoil: 0.03,
    color: 0xffa63d,
    unlockWave: 4,
    falloff: { start: 8, end: 20, min: 0.35 },
    evolve: {
      level: 3,
      name: '熔毁弹',
      desc: '每第 3 发装填熔毁弹,命中后爆燃并点燃敌人',
    },
  },
  {
    id: 'sniper',
    name: '狙击枪',
    desc: '单发 105 高伤,贯穿最多 3 名敌人,无距离衰减',
    cost: 1500,
    damage: 105,
    pellets: 1,
    spread: 0.001,
    moveSpreadMul: 1.5,
    fireInterval: 0.85,
    magSize: 5,
    reloadTime: 2.2,
    recoil: 0.035,
    color: 0xb46bff,
    unlockWave: 6,
    pierce: 3,
  },
  {
    id: 'plasma',
    name: '等离子枪',
    desc: '高连射能量武器,持续开火精度下降,适合点射爆发',
    cost: 2500,
    damage: 16,
    pellets: 1,
    spread: 0.005,
    moveSpreadMul: 0.9,
    fireInterval: 0.095,
    magSize: 25,
    reloadTime: 1.8,
    recoil: 0.012,
    color: 0x6dff5e,
    unlockWave: 8,
    bloom: 0.003,
    falloff: { start: 18, end: 36, min: 0.6 },
  },
];

export const DEFAULT_WEAPON: WeaponDef = WEAPON_DEFS[0];

export function getWeaponDef(id: string): WeaponDef | undefined {
  return WEAPON_DEFS.find((d) => d.id === id);
}

/** 单把武器的独立强化:每级伤害 +12%、射速 +4%、弹匣 +4、换弹 -5%。 */
export const WEAPON_UPGRADE = {
  maxLevel: 5,
  damagePerLevel: 0.12,
  ratePerLevel: 0.04,
  magPerLevel: 4,
  reloadPerLevel: 0.05,
  cost: (level: number): number => 300 + level * 250,
} as const;

export type ItemId = 'medkit' | 'shield' | 'overload';

export interface ItemDef {
  id: ItemId;
  name: string;
  desc: string;
  cost: number;
  hotkey: string;
  icon: string;
}

export const ITEM_DEFS: ItemDef[] = [
  {
    id: 'medkit',
    name: '纳米医疗包',
    desc: '立即回复 50 点生命',
    cost: 750,
    hotkey: '1',
    icon: '✚',
  },
  {
    id: 'shield',
    name: '能量护盾',
    desc: '6 秒免疫所有伤害,期间武器无限弹药',
    cost: 1000,
    hotkey: '2',
    icon: '🛡',
  },
  {
    id: 'overload',
    name: '超载核心',
    desc: '8 秒内武器伤害翻倍',
    cost: 1250,
    hotkey: '3',
    icon: '⚡',
  },
];

export const ITEM_MAX_STACK = 3;

export type UpgradeId = 'damage' | 'health' | 'speed';

export interface UpgradeDef {
  id: UpgradeId;
  name: string;
  desc: string;
  maxLevel: number;
  cost: (level: number) => number;
}

export const UPGRADE_DEFS: UpgradeDef[] = [
  {
    id: 'damage',
    name: '火力强化',
    desc: '所有武器伤害 +10%',
    maxLevel: 5,
    cost: (level) => 400 + level * 300,
  },
  {
    id: 'health',
    name: '生命强化',
    desc: '生命上限 +20,并立即回复 20 点',
    maxLevel: 5,
    cost: (level) => 350 + level * 300,
  },
  {
    id: 'speed',
    name: '机动强化',
    desc: '移动与冲刺速度 +6%',
    maxLevel: 4,
    cost: (level) => 300 + level * 250,
  },
];