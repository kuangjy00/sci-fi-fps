import * as THREE from 'three';

interface EffectItem {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  spin: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
  grow: number;
}

const UP = new THREE.Vector3(0, 1, 0);

/** 管理所有瞬态视觉元素:弹道轨迹、火花、敌人残骸。 */
export class Effects {
  private scene: THREE.Scene;
  private items: EffectItem[] = [];
  /** 粒子数量系数:手机低配路径下调(0.5=减半)。 */
  particleMul = 1;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  private scaleCount(count: number): number {
    return Math.max(1, Math.round(count * this.particleMul));
  }

  addTracer(
    from: THREE.Vector3,
    to: THREE.Vector3,
    color = 0xffd9a0,
    radius = 0.015,
    life = 0.07
  ): void {
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    if (len < 0.05) return;

    const geo = new THREE.CylinderGeometry(radius, radius, len, 4, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(from).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
    this.scene.add(mesh);

    this.items.push({
      mesh,
      vel: new THREE.Vector3(),
      spin: new THREE.Vector3(),
      life,
      maxLife: life,
      gravity: 0,
      grow: 0,
    });
  }

  addSparks(pos: THREE.Vector3, color: number, count = 6): void {
    for (let i = 0; i < this.scaleCount(count); i++) {
      const geo = new THREE.BoxGeometry(0.05, 0.05, 0.05);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      this.scene.add(mesh);

      const vel = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() * 0.8,
        Math.random() - 0.5
      )
        .normalize()
        .multiplyScalar(2 + Math.random() * 4);

      this.items.push({
        mesh,
        vel,
        spin: new THREE.Vector3(),
        life: 0.28 + Math.random() * 0.15,
        maxLife: 0.43,
        gravity: -12,
        grow: 0,
      });
    }
  }

  addDebris(pos: THREE.Vector3, color: number, count = 10): void {
    for (let i = 0; i < this.scaleCount(count); i++) {
      const s = 0.08 + Math.random() * 0.1;
      const geo = new THREE.BoxGeometry(s, s, s);
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.5,
        metalness: 0.6,
        transparent: true,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        pos.x + (Math.random() - 0.5) * 0.5,
        0.8 + Math.random() * 0.9,
        pos.z + (Math.random() - 0.5) * 0.5
      );
      this.scene.add(mesh);

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 5,
        2 + Math.random() * 4,
        (Math.random() - 0.5) * 5
      );
      const spin = new THREE.Vector3(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      );

      this.items.push({
        mesh,
        vel,
        spin,
        life: 0.6 + Math.random() * 0.3,
        maxLife: 0.9,
        gravity: -10,
        grow: 0,
      });
    }
  }

  addExplosion(pos: THREE.Vector3, radius: number): void {
    const geo = new THREE.SphereGeometry(0.5, 12, 10);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffaa44,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    this.scene.add(mesh);

    this.items.push({
      mesh,
      vel: new THREE.Vector3(),
      spin: new THREE.Vector3(),
      life: 0.3,
      maxLife: 0.3,
      gravity: 0,
      grow: radius * 3,
    });

    this.addSparks(pos, 0xff8833, 14);
  }

  /** M1:敌人死亡的能量爆散 — 按敌人发光色向外喷发的加色粒子。 */
  addEnergyBurst(pos: THREE.Vector3, color: number, count = 12): void {
    for (let i = 0; i < this.scaleCount(count); i++) {
      const geo = new THREE.BoxGeometry(0.07, 0.07, 0.07);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      this.scene.add(mesh);

      const theta = Math.random() * Math.PI * 2;
      const up = 0.4 + Math.random() * 0.6;
      const vel = new THREE.Vector3(
        Math.cos(theta),
        up,
        Math.sin(theta)
      )
        .normalize()
        .multiplyScalar(3 + Math.random() * 5);

      this.items.push({
        mesh,
        vel,
        spin: new THREE.Vector3(
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 14,
          0
        ),
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        gravity: -6,
        grow: 0,
      });
    }
  }

  /** M1:地面冲击环 — 击杀/爆炸时向外扩散的光环。 */
  addRing(pos: THREE.Vector3, color: number, maxRadius = 2): void {
    const geo = new THREE.RingGeometry(0.86, 1, 32);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(pos.x, 0.06, pos.z);
    this.scene.add(mesh);

    this.items.push({
      mesh,
      vel: new THREE.Vector3(),
      spin: new THREE.Vector3(),
      life: 0.35,
      maxLife: 0.35,
      gravity: 0,
      grow: maxRadius,
    });
  }

  /** M1:抛壳 — 从枪身右侧抛出的小弹壳,不遮挡视野中心。 */
  addShell(pos: THREE.Vector3, rightX: number, rightZ: number): void {
    const geo = new THREE.BoxGeometry(0.035, 0.02, 0.05);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x9a7430,
      transparent: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    this.scene.add(mesh);

    this.items.push({
      mesh,
      vel: new THREE.Vector3(
        rightX * (1.5 + Math.random()),
        1.2 + Math.random() * 0.8,
        rightZ * (1.5 + Math.random())
      ),
      spin: new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      ),
      life: 0.4,
      maxLife: 0.4,
      gravity: -9,
      grow: 0,
    });
  }

  /** M1:冲刺拖尾 — 在相机周围生成向后的速度线。 */
  addDashStreaks(pos: THREE.Vector3, dirX: number, dirZ: number): void {
    const backX = -dirX;
    const backZ = -dirZ;
    for (let i = 0; i < this.scaleCount(7); i++) {
      const len = 0.8 + Math.random() * 1.6;
      const geo = new THREE.BoxGeometry(0.02, 0.02, len);
      const mat = new THREE.MeshBasicMaterial({
        color: 0x6ff7d2,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        pos.x + (Math.random() - 0.5) * 1.6,
        Math.max(0.3, pos.y + (Math.random() - 0.5) * 1.4),
        pos.z + (Math.random() - 0.5) * 1.6
      );
      mesh.rotation.y = Math.atan2(backX, backZ);
      this.scene.add(mesh);

      this.items.push({
        mesh,
        vel: new THREE.Vector3(backX * 6, 0, backZ * 6),
        spin: new THREE.Vector3(),
        life: 0.22,
        maxLife: 0.22,
        gravity: 0,
        grow: 0,
      });
    }
  }

  update(dt: number): void {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i];
      item.life -= dt;

      if (item.life <= 0) {
        this.scene.remove(item.mesh);
        item.mesh.geometry.dispose();
        (item.mesh.material as THREE.Material).dispose();
        this.items.splice(i, 1);
        continue;
      }

      if (item.gravity !== 0 || item.vel.lengthSq() > 0) {
        item.vel.y += item.gravity * dt;
        item.mesh.position.addScaledVector(item.vel, dt);
        if (
          item.gravity !== 0 &&
          item.mesh.position.y < 0.04 &&
          item.vel.y < 0
        ) {
          item.mesh.position.y = 0.04;
          item.vel.y *= -0.35;
          item.vel.x *= 0.7;
          item.vel.z *= 0.7;
        }
      }

      if (item.spin.lengthSq() > 0) {
        item.mesh.rotation.x += item.spin.x * dt;
        item.mesh.rotation.y += item.spin.y * dt;
        item.mesh.rotation.z += item.spin.z * dt;
      }

      if (item.grow > 0) {
        const t = 1 - item.life / item.maxLife;
        item.mesh.scale.setScalar(1 + t * item.grow);
      }

      const mat = item.mesh.material as THREE.MeshBasicMaterial;
      if (mat.transparent) {
        mat.opacity = Math.max(0, item.life / item.maxLife);
      }
    }
  }

  reset(): void {
    for (const item of this.items) {
      this.scene.remove(item.mesh);
      item.mesh.geometry.dispose();
      (item.mesh.material as THREE.Material).dispose();
    }
    this.items = [];
  }
}