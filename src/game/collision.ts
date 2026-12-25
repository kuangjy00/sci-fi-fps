export interface Obstacle {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
}

/** footY 为移动者脚底高度:脚底高于障碍顶部时可以越过。 */
export function circleCollides(
  x: number,
  z: number,
  radius: number,
  obstacles: Obstacle[],
  footY = 0
): boolean {
  for (const o of obstacles) {
    if (footY >= o.height) continue;
    if (
      x > o.minX - radius &&
      x < o.maxX + radius &&
      z > o.minZ - radius &&
      z < o.maxZ + radius
    ) {
      return true;
    }
  }
  return false;
}

export interface MoveResult {
  x: number;
  z: number;
  blocked: boolean;
}

/** 分轴滑动碰撞:先尝试 X 再尝试 Z,被挡住的方向保持原位。 */
export function moveWithCollision(
  x: number,
  z: number,
  dx: number,
  dz: number,
  radius: number,
  obstacles: Obstacle[],
  bounds: number,
  footY = 0
): MoveResult {
  let nx = x;
  let nz = z;
  let blocked = false;

  const cx = x + dx;
  if (dx !== 0) {
    if (
      !circleCollides(cx, z, radius, obstacles, footY) &&
      Math.abs(cx) < bounds
    ) {
      nx = cx;
    } else {
      blocked = true;
    }
  }

  const cz = z + dz;
  if (dz !== 0) {
    if (
      !circleCollides(nx, cz, radius, obstacles, footY) &&
      Math.abs(cz) < bounds
    ) {
      nz = cz;
    } else {
      blocked = true;
    }
  }

  return { x: nx, z: nz, blocked };
}

export function pointInsideObstacle(
  x: number,
  y: number,
  z: number,
  obstacles: Obstacle[]
): boolean {
  for (const o of obstacles) {
    if (
      x > o.minX &&
      x < o.maxX &&
      z > o.minZ &&
      z < o.maxZ &&
      y < o.height
    ) {
      return true;
    }
  }
  return false;
}