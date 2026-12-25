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
}

export const WEAPON_DEFS: WeaponDef[] = [
  {
    id: 'rifle',
    name: '突击步枪',
    desc: '制式能量步枪,均衡可靠',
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
  },
  {
    id: 'smg',
    name: '冲锋枪',
    desc: '射速极快,适合近距离压制',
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
  },
  {
    id: 'shotgun',
    name: '霰弹枪',
    desc: '一次抛出 7 枚弹丸,近身毁灭性打击',
    cost: 1000,
    damage: 9,
    pellets: 7,
    spread: 0.05,
    moveSpreadMul: 1.2,
    fireInterval: 0.75,
    magSize: 8,
    reloadTime: 2.4,
    recoil: 0.03,
    color: 0xffa63d,
  },
  {
    id: 'sniper',
    name: '狙击枪',
    desc: '单发高伤,几乎无扩散,射速慢',
    cost: 1500,
    damage: 60,
    pellets: 1,
    spread: 0.001,
    moveSpreadMul: 1.5,
    fireInterval: 0.9,
    magSize: 5,
    reloadTime: 2.2,
    recoil: 0.035,
    color: 0xb46bff,
  },
  {
    id: 'plasma',
    name: '等离子枪',
    desc: '实验性武器,高伤高速连射',
    cost: 2500,
    damage: 22,
    pellets: 1,
    spread: 0.005,
    moveSpreadMul: 0.9,
    fireInterval: 0.09,
    magSize: 25,
    reloadTime: 1.8,
    recoil: 0.012,
    color: 0x6dff5e,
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
    cost: 150,
    hotkey: '1',
    icon: '✚',
  },
  {
    id: 'shield',
    name: '能量护盾',
    desc: '6 秒内免疫所有伤害',
    cost: 200,
    hotkey: '2',
    icon: '🛡',
  },
  {
    id: 'overload',
    name: '超载核心',
    desc: '8 秒内武器伤害翻倍',
    cost: 250,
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