import * as THREE from 'three';

/** M3:场景互动道具 — 可破坏能量桶(爆炸范围伤害)与补给舱(拾取随机强化)。 */
export interface FieldProp {
  kind: 'barrel' | 'pod';
  group: THREE.Group;
  hp: number;
  alive: boolean;
}

export interface FieldPropsHooks {
  onBarrelDestroyed: (pos: THREE.Vector3) => void;
  onPodCollected: (pos: THREE.Vector3) => void;
}

const BARREL_SPOTS: [number, number][] = [
  [-16, -5],
  [16, 5],
  [-6, -16],
  [6, 16],
];
const POD_SPOTS: [number, number][] = [
  [-16, 10],
  [16, -10],
  [10, 16],
  [-10, -16],
];

const BARREL_HP = 40;
const POD_PICKUP_RADIUS = 1.35;

/** 每波重建:能量桶全部恢复,补给舱按 rng 从固定点位选一个出现(Boss 波不出)。 */
export class FieldProps {
  /** 武器射线检测用的根节点集合。 */
  roots: THREE.Object3D[] = [];

  private scene: THREE.Scene;
  private hooks: FieldPropsHooks;
  private barrels: FieldProp[] = [];
  private pod: FieldProp | null = null;
  private pulse = 0;
  private disposables: (THREE.BufferGeometry | THREE.Material)[] = [];

  constructor(scene: THREE.Scene, hooks: FieldPropsHooks) {
    this.scene = scene;
    this.hooks = hooks;
    this.buildBarrels();
  }

  resetForWave(wave: number, rng: () => number): void {
    for (const b of this.barrels) {
      b.hp = BARREL_HP;
      b.alive = true;
      b.group.visible = true;
    }
    this.removePod();
    this.roots = this.barrels.map((b) => b.group);
    if (wave >= 2 && wave % 5 !== 0) {
      const [px, pz] = POD_SPOTS[Math.floor(rng() * POD_SPOTS.length) % POD_SPOTS.length];
      this.pod = this.buildPod(px, pz);
      this.roots.push(this.pod.group);
    }
  }

  /** 从射线检测集合中移除(摧毁/拾取后不再挡弹)。 */
  private detach(prop: FieldProp): void {
    this.roots = this.roots.filter((r) => r !== prop.group);
  }

  update(dt: number, playerPos: THREE.Vector3): void {
    this.pulse += dt;
    if (!this.pod || !this.pod.alive) return;
    const p = this.pod.group.position;
    // 顶灯呼吸 + 缓慢自转,提示可交互
    const glowOpacity = 0.55 + 0.4 * Math.sin(this.pulse * 4);
    for (const child of this.pod.group.children) {
      if (child.userData.glow) {
        ((child as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity =
          glowOpacity;
      }
    }
    this.pod.group.rotation.y += dt * 0.6;
    const d = Math.hypot(playerPos.x - p.x, playerPos.z - p.z);
    if (d < POD_PICKUP_RADIUS) {
      this.pod.alive = false;
      this.pod.group.visible = false;
      this.detach(this.pod);
      this.hooks.onPodCollected(p.clone());
    }
  }

  /** 对道具造成伤害;返回是否被摧毁。能量桶可被击爆,补给舱只挡弹。 */
  damage(prop: FieldProp, amount: number): boolean {
    if (prop.kind !== 'barrel' || !prop.alive) return false;
    prop.hp -= amount;
    if (prop.hp > 0) return false;
    prop.alive = false;
    prop.group.visible = false;
    this.detach(prop);
    this.hooks.onBarrelDestroyed(prop.group.position.clone());
    return true;
  }

  /** 爆炸波及附近能量桶引发连锁。 */
  chainExplode(pos: THREE.Vector3, radius: number): void {
    for (const b of this.barrels) {
      if (!b.alive) continue;
      const d = Math.hypot(b.group.position.x - pos.x, b.group.position.z - pos.z);
      if (d < radius) this.damage(b, 1e9);
    }
  }

  /** 整局重置时清空。 */
  clear(): void {
    for (const b of this.barrels) {
      b.alive = false;
      b.group.visible = false;
    }
    this.removePod();
    this.roots = [];
  }

  private buildBarrels(): void {
    const bodyGeo = this.track(new THREE.CylinderGeometry(0.45, 0.45, 1.15, 12));
    const bodyMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x37404d,
        roughness: 0.45,
        metalness: 0.7,
      })
    );
    const bandGeo = this.track(new THREE.CylinderGeometry(0.47, 0.47, 0.18, 12));
    const bandMat = this.track(
      new THREE.MeshBasicMaterial({ color: 0xff8c42 })
    );

    for (const [x, z] of BARREL_SPOTS) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = 0.58;
      g.add(body);
      const band = new THREE.Mesh(bandGeo, bandMat);
      band.position.y = 0.82;
      g.add(band);
      const cap = new THREE.Mesh(bandGeo, bandMat);
      cap.scale.setScalar(0.6);
      cap.position.y = 1.2;
      g.add(cap);
      g.position.set(x, 0, z);
      g.userData.prop = { kind: 'barrel' as const, group: g, hp: BARREL_HP, alive: true };
      this.scene.add(g);
      const prop = g.userData.prop as FieldProp;
      this.barrels.push(prop);
      g.visible = false;
    }
    // 首波开始前不出现在射线检测集合中,由 resetForWave 按波次填充
    this.roots = [];
  }

  private buildPod(x: number, z: number): FieldProp {
    const g = new THREE.Group();
    const boxGeo = this.track(new THREE.BoxGeometry(0.8, 0.55, 0.6));
    const boxMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x2c4234,
        roughness: 0.5,
        metalness: 0.4,
      })
    );
    const box = new THREE.Mesh(boxGeo, boxMat);
    box.position.y = 0.28;
    g.add(box);

    const glowMat = this.track(
      new THREE.MeshBasicMaterial({
        color: 0x6dff5e,
        transparent: true,
        opacity: 0.8,
      })
    );
    const stripGeo = this.track(new THREE.BoxGeometry(0.84, 0.08, 0.64));
    const strip = new THREE.Mesh(stripGeo, glowMat);
    strip.position.y = 0.42;
    strip.userData.glow = true;
    g.add(strip);

    const lampGeo = this.track(new THREE.OctahedronGeometry(0.14));
    const lamp = new THREE.Mesh(lampGeo, glowMat);
    lamp.position.y = 0.85;
    lamp.userData.glow = true;
    g.add(lamp);

    g.position.set(x, 0, z);
    g.userData.prop = { kind: 'pod' as const, group: g, hp: 0, alive: true };
    this.scene.add(g);
    return g.userData.prop as FieldProp;
  }

  private removePod(): void {
    if (this.pod) {
      this.scene.remove(this.pod.group);
      this.pod = null;
    }
  }

  private track<T extends THREE.BufferGeometry | THREE.Material>(d: T): T {
    this.disposables.push(d);
    return d;
  }
}