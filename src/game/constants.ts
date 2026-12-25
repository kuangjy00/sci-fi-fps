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
} as const;

export const COMBO = {
  window: 3,
  maxStacks: 20,
  step: 0.1,
} as const;

export const RADAR_RANGE = 26;

export const WEAPON = {
  moveSpread: 0.018,
} as const;

export const DEFAULT_SENSITIVITY = 0.0022;
export const SENSITIVITY_SCALE = 0.0001; // 滑块值 * 缩放 = 实际灵敏度
export const TOUCH_LOOK_SCALE = 2.6; // 触屏滑动距离相对鼠标位移的放大倍数
export const MAX_PITCH = Math.PI / 2 - 0.05;
export const BASE_FOV = 75;