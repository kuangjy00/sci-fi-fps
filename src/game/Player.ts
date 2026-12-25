import * as THREE from 'three';
import { Obstacle, moveWithCollision } from './collision';
import { ARENA_HALF, DASH, GRAVITY, PLAYER } from './constants';

export interface PlayerUpdateResult {
  moving: boolean;
  landed: boolean;
}

export class Player {
  position = new THREE.Vector3(0, PLAYER.eyeHeight, 16);
  yaw = 0;
  pitch = 0;
  hp: number = PLAYER.maxHp;
  maxHp: number = PLAYER.maxHp;
  speedMul = 1;
  /** A1 抽卡 buff:移速/冲刺冷却倍率,由 Game 设置。 */
  buffSpeedMul = 1;
  /** M2:环境减速倍率(HazardSystem 设置,<1=减速)。 */
  hazardSlow = 1;
  dashCdMul = 1;
  /** M2:弹射气流水平冲量(由 Game 注入,随时间衰减)。 */
  launchVX = 0;
  launchVZ = 0;

  bobPhase = 0;
  bobOffset = 0;
  shakePitch = 0;
  shakeYaw = 0;
  private shakeTime = 0;
  private vy = 0;
  private grounded = true;
  private dashTime = 0;
  private dashCooldown = 0;
  private dashIFrames = 0;
  private dashDirX = 0;
  private dashDirZ = 0;

  get isGrounded(): boolean {
    return this.grounded;
  }

  get isDashing(): boolean {
    return this.dashTime > 0;
  }

  /** 冲刺无敌帧:期间免疫所有敌方伤害。 */
  get isInvulnerable(): boolean {
    return this.dashIFrames > 0;
  }

  /** 冲刺剩余冷却比例(0=就绪,1=刚用完)。 */
  get dashCooldownFrac(): number {
    return Math.min(1, this.dashCooldown / (DASH.cooldown * this.dashCdMul));
  }

  reset(): void {
    this.position.set(0, PLAYER.eyeHeight, 16);
    this.yaw = 0;
    this.pitch = 0;
    this.hp = PLAYER.maxHp;
    this.bobPhase = 0;
    this.bobOffset = 0;
    this.shakeTime = 0;
    this.shakePitch = 0;
    this.shakeYaw = 0;
    this.vy = 0;
    this.grounded = true;
    this.maxHp = PLAYER.maxHp;
    this.speedMul = 1;
    this.buffSpeedMul = 1;
    this.hazardSlow = 1;
    this.launchVX = 0;
    this.launchVZ = 0;
    this.dashCdMul = 1;
    this.dashTime = 0;
    this.dashCooldown = 0;
    this.dashIFrames = 0;
  }

  jump(): boolean {
    if (!this.grounded || this.isDashing) return false;
    this.vy = PLAYER.jumpVelocity;
    this.grounded = false;
    return true;
  }

  heal(amount: number): void {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  tryDash(wx: number, wz: number): boolean {
    if (this.dashCooldown > 0 || this.dashTime > 0) return false;
    const len = Math.hypot(wx, wz);
    if (len < 0.001) return false;
    this.dashDirX = wx / len;
    this.dashDirZ = wz / len;
    this.dashTime = DASH.duration;
    this.dashIFrames = DASH.iFrames;
    this.dashCooldown = DASH.cooldown * this.dashCdMul;
    return true;
  }

  /** 冲刺方向(单位向量),供特效拖尾使用。 */
  get dashDir(): { x: number; z: number } {
    return { x: this.dashDirX, z: this.dashDirZ };
  }

  addShake(): void {
    this.shakeTime = 0.3;
  }

  takeDamage(damage: number): boolean {
    this.hp = Math.max(0, this.hp - damage);
    return this.hp <= 0;
  }

  /** M2:弹射气流冲量 — 沿指定方向获得一段水平推力。 */
  launch(dirX: number, dirZ: number, speed = 13): void {
    this.launchVX = dirX * speed;
    this.launchVZ = dirZ * speed;
  }

  look(dx: number, dy: number, sensitivity: number, maxPitch: number): void {
    this.yaw -= dx * sensitivity;
    this.pitch -= dy * sensitivity;
    this.pitch = Math.max(-maxPitch, Math.min(maxPitch, this.pitch));
  }

  update(
    dt: number,
    forwardInput: number,
    strafeInput: number,
    sprint: boolean,
    obstacles: Obstacle[]
  ): PlayerUpdateResult {
    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
      const s = Math.max(this.shakeTime, 0) * 0.05;
      this.shakePitch = (Math.random() - 0.5) * s;
      this.shakeYaw = (Math.random() - 0.5) * s;
    } else {
      this.shakePitch = 0;
      this.shakeYaw = 0;
    }

    // 垂直运动
    let landed = false;
    if (!this.grounded) {
      this.vy -= GRAVITY * dt;
      this.position.y += this.vy * dt;
      if (this.position.y <= PLAYER.eyeHeight) {
        this.position.y = PLAYER.eyeHeight;
        this.vy = 0;
        this.grounded = true;
        landed = true;
      }
    }

    // 水平运动(脚底高于障碍顶部时可越过)
    const footY = this.position.y - PLAYER.eyeHeight;

    // M2:弹射冲量 decay(与移动输入无关,始终生效)
    const hasLaunch =
      Math.abs(this.launchVX) > 0.01 || Math.abs(this.launchVZ) > 0.01;
    const launchStepX = this.launchVX * dt;
    const launchStepZ = this.launchVZ * dt;
    if (hasLaunch) {
      const decay = Math.max(0, 1 - dt * 3.2);
      this.launchVX *= decay;
      this.launchVZ *= decay;
    }

    // 冲刺闪避优先于常规移动
    this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.dashIFrames = Math.max(0, this.dashIFrames - dt);
    if (this.dashTime > 0) {
      this.dashTime -= dt;
      const step = DASH.speed * dt;
      const res = moveWithCollision(
        this.position.x,
        this.position.z,
        this.dashDirX * step + launchStepX,
        this.dashDirZ * step + launchStepZ,
        PLAYER.radius,
        obstacles,
        ARENA_HALF,
        footY
      );
      this.position.x = res.x;
      this.position.z = res.z;
      this.bobOffset *= Math.max(0, 1 - dt * 8);
      return { moving: false, landed };
    }
    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    let wx = -sin * forwardInput + cos * strafeInput;
    let wz = -cos * forwardInput - sin * strafeInput;
    const len = Math.hypot(wx, wz);

    if (len < 0.001 && !hasLaunch) {
      this.bobOffset *= Math.max(0, 1 - dt * 8);
      this.bobPhase = 0;
      return { moving: false, landed };
    }

    if (len >= 0.001) {
      wx /= len;
      wz /= len;
    }
    const speed =
      (sprint ? PLAYER.sprintSpeed : PLAYER.walkSpeed) *
      this.speedMul *
      this.buffSpeedMul *
      this.hazardSlow;
    const res = moveWithCollision(
      this.position.x,
      this.position.z,
      wx * speed * dt + launchStepX,
      wz * speed * dt + launchStepZ,
      PLAYER.radius,
      obstacles,
      ARENA_HALF,
      footY
    );
    this.position.x = res.x;
    this.position.z = res.z;

    this.bobPhase += dt * (sprint ? 11 : 8);
    this.bobOffset = Math.sin(this.bobPhase) * 0.035;
    return { moving: true, landed };
  }
}