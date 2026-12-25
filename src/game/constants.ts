export const ARENA_HALF = 20;
export const WALL_HEIGHT = 5;
export const MAX_DELTA = 0.05;
export const GRAVITY = 18;

export const PLAYER = {
  radius: 0.5,
  eyeHeight: 1.7,
  walkSpeed: 5.5,
  sprintSpeed: 8.5,
  maxHp: 100,
  jumpVelocity: 6.5,
} as const;

export const DASH = {
  speed: 16,
  duration: 0.16,
  cooldown: 1.3,
  doubleTapMs: 280,
  /** 冲刺附带的无敌帧时长(略长于冲刺本身,允许贴脸闪避)。 */
  iFrames: 0.3,
} as const;

export const COMBO = {
  window: 3,
  maxStacks: 20,
  step: 0.1,
} as const;

/** M1:连杀播报档位。达到 kills 时触发更高分倍率与播报。 */
export const COMBO_TIERS: { kills: number; label: string; bonus: number }[] = [
  { kills: 2, label: '双杀', bonus: 0 },
  { kills: 3, label: '三连杀', bonus: 0.1 },
  { kills: 4, label: '四连杀', bonus: 0.15 },
  { kills: 5, label: '五连杀·大杀四方', bonus: 0.3 },
  { kills: 7, label: '七连·势不可挡', bonus: 0.4 },
  { kills: 10, label: '十连·杀戮机器', bonus: 0.6 },
  { kills: 15, label: '十五连·毁灭风暴', bonus: 0.8 },
  { kills: 20, label: '二十连·传奇', bonus: 1.0 },
];

export const RADAR_RANGE = 26;

export const WEAPON = {
  moveSpread: 0.018,
} as const;

export const DEFAULT_SENSITIVITY = 0.0022;
export const SENSITIVITY_SCALE = 0.0001; // 滑块值 * 缩放 = 实际灵敏度
export const TOUCH_LOOK_SCALE = 2.6; // 触屏滑动距离相对鼠标位移的放大倍数
export const MAX_PITCH = Math.PI / 2 - 0.05;
export const BASE_FOV = 75;