import * as THREE from 'three';

interface FloatItem {
  sprite: THREE.Sprite;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
}

const MAX_ITEMS = 40;

/** 3D 空间中的漂浮文字(伤害数字、拾取提示),Canvas 程序化生成。 */
export class FloatText {
  private scene: THREE.Scene;
  private items: FloatItem[] = [];

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  add(pos: THREE.Vector3, text: string, color = '#ffd166', size = 1): void {
    if (this.items.length >= MAX_ITEMS) return;

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.font = 'bold 34px "Segoe UI", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
    ctx.strokeText(text, 128, 32);
    ctx.fillStyle = color;
    ctx.fillText(text, 128, 32);

    const tex = new THREE.CanvasTexture(canvas);
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(pos);
    sprite.scale.set(2.2 * size, 0.55 * size, 1);
    this.scene.add(sprite);

    this.items.push({
      sprite,
      vel: new THREE.Vector3(
        (Math.random() - 0.5) * 0.6,
        1.6,
        (Math.random() - 0.5) * 0.6
      ),
      life: 0.9,
      maxLife: 0.9,
    });
  }

  update(dt: number): void {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i];
      item.life -= dt;

      if (item.life <= 0) {
        this.scene.remove(item.sprite);
        const mat = item.sprite.material;
        mat.map?.dispose();
        mat.dispose();
        this.items.splice(i, 1);
        continue;
      }

      item.sprite.position.addScaledVector(item.vel, dt);
      item.vel.y *= Math.max(0, 1 - dt * 2);
      (item.sprite.material as THREE.SpriteMaterial).opacity =
        item.life / item.maxLife;
    }
  }

  reset(): void {
    for (const item of this.items) {
      this.scene.remove(item.sprite);
      const mat = item.sprite.material;
      mat.map?.dispose();
      mat.dispose();
    }
    this.items = [];
  }
}