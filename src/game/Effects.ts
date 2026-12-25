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

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  addTracer(from: THREE.Vector3, to: THREE.Vector3): void {
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    if (len < 0.05) return;

    const geo = new THREE.CylinderGeometry(0.015, 0.015, len, 4, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffd9a0,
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
      life: 0.07,
      maxLife: 0.07,
      gravity: 0,
      grow: 0,
    });
  }

  addSparks(pos: THREE.Vector3, color: number, count = 6): void {
    for (let i = 0; i < count; i++) {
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
    for (let i = 0; i < count; i++) {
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