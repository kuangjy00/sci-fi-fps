import * as THREE from 'three';
import { AudioSystem } from './Audio';

/** M2:环境机制回调 — Game 负责结算伤害/减速/推力与音画反馈。 */
export interface HazardCallbacks {
  /** 危险区持续伤害(熔岩/孢子/电网/根须)。 */
  onTickDamage: (amount: number) => void;
  /** 喷口/爆发类瞬时伤害(以玩家为中心判定半径)。 */
  onBurst: (amount: number, x: number, z: number, radius: number) => void;
  /** 本帧减速倍率汇总(1=正常,<1=减速)。 */
  setSlow: (mul: number) => void;
  /** 弹飞冲量方向。 */
  onLaunch: (dirX: number, dirZ: number) => void;
  /** 预警提示(机制名)。 */
  onWarning: (text: string) => void;
  /** 爆发反馈色(震屏/闪光用)。 */
  onBurstFeedback: (color: number) => void;
  /** 危险区持续命中的音画反馈(Game 侧节流)。 */
  onTickFeedback: () => void;
}

type ZoneKind = 'lava' | 'spore' | 'grid';

interface Zone {
  kind: ZoneKind;
  x: number;
  z: number;
  radius: number;
  warn: number;
  active: number;
  cooldown: number;
  warnPeriod: number;
  activeDuration: number;
  tickAcc: number;
  /** 预警文本(按图定制,如「冰爆节点」「孢子云」)。 */
  warnText: string;
  warnMesh: THREE.Mesh;
  activeMesh: THREE.Mesh;
}

interface Vent {
  x: number;
  z: number;
  steam: boolean;
  warn: number;
  cooldown: number;
  period: number;
  warnText: string;
  disc: THREE.Mesh;
}

interface Gust {
  z: number;
  dir: 1 | -1;
  warn: number;
  active: number;
  cooldown: number;
  period: number;
  warnText: string;
  strip: THREE.Mesh;
}

const WARN_TIME = 1.3; // 所有伤害预警 ≥ 1 秒,满足作战单要求

const ZONE_STYLE: Record<ZoneKind, { color: number; dmg: number; slow: number; duration: number; period: number }> = {
  lava: { color: 0xff5a1f, dmg: 8, slow: 1, duration: 4.5, period: 11 },
  spore: { color: 0x7dff5e, dmg: 4, slow: 0.7, duration: 5.5, period: 13 },
  grid: { color: 0x8a6fff, dmg: 7, slow: 1, duration: 3.5, period: 12 },
};

/** 每张地图三类环境机制(固定坐标+固定周期,预警明显,不随机秒杀):
 * 熔火船坞:熔岩槽(伤害区) / 喷焰口(爆发) / 蒸汽口(减速爆发)
 * 冰晶裂原:冰爆节点(爆发) / 冰雾区(减速伤害区) / 风穴(弹飞)
 * 轨道天穹:弹射气流带(弹飞) / 过载电网(伤害区) / 护盾脉冲口(减速爆发)
 * 异星遗迹:孢子云(伤害+减速区) / 遗迹放电柱(爆发) / 地裂根须(伤害区) */
export class HazardSystem {
  private root = new THREE.Group();
  private audio: AudioSystem;
  private cb: HazardCallbacks;
  private zones: Zone[] = [];
  private vents: Vent[] = [];
  private gusts: Gust[] = [];
  private active = false;
  private slowMul = 1;
  private slowSources: number[] = [];
  /** 弹飞冷却(秒),避免气流持续推动导致失控。 */
  private launchCooldown = 0;

  constructor(scene: THREE.Scene, audio: AudioSystem, cb: HazardCallbacks) {
    this.audio = audio;
    this.cb = cb;
    scene.add(this.root);
  }

  /** 切图时重建机制。index = 地图序号。 */
  setLayout(index: number): void {
    this.clear();
    const idx = ((index % 4) + 4) % 4;
    switch (idx) {
      case 0: // 熔火船坞
        this.zone('lava', -13, 8, 2.6, '熔岩槽');
        this.zone('lava', 13, -8, 2.6, '熔岩槽');
        this.zone('lava', 0, -14.5, 2.2, '熔岩槽');
        this.vent(-8, -12, 7, false, '喷焰口');
        this.vent(8, 12, 8.5, false, '喷焰口');
        this.vent(13, -2.5, 10, true, '蒸汽喷口');
        break;
      case 1: // 冰晶裂原
        this.zone('spore', -11, -10, 2.8, '冰雾区');
        this.zone('spore', 11, 9, 2.8, '冰雾区');
        this.gust(-14.5, 8, '裂谷风穴');
        this.gust(14.5, 10, '裂谷风穴');
        this.vent(-4.5, 12, 9, false, '冰爆节点');
        this.vent(5, -11, 11, false, '冰爆节点');
        break;
      case 2: // 轨道天穹
        this.gust(-9, 7.5, '弹射气流');
        this.gust(9, 9.5, '弹射气流');
        this.zone('grid', -12, 3, 2.4, '过载电网');
        this.zone('grid', 12, -3, 2.4, '过载电网');
        this.vent(0, 14.5, 9, true, '护盾脉冲');
        break;
      case 3: // 异星遗迹
        this.zone('spore', -9, -12, 3, '孢子云');
        this.zone('spore', 10, 10, 3, '孢子云');
        this.vent(-13, 6, 8, false, '遗迹放电柱');
        this.vent(13, -6, 10, false, '遗迹放电柱');
        this.zone('grid', 0, -6.5, 1.9, '地裂根须');
        break;
    }
  }

  setActive(on: boolean): void {
    this.active = on;
    if (!on) {
      this.slowSources = [];
      this.slowMul = 1;
      this.launchCooldown = 0;
      this.cb.setSlow(1);
    }
  }

  /** 每帧调用:预警调度 → 状态推进 → 玩家交互 → 减速汇总。 */
  tick(dt: number, playerPos: THREE.Vector3): void {
    if (!this.active) return;
    this.slowSources = [];
    this.launchCooldown = Math.max(0, this.launchCooldown - dt);

    // ---- 预警调度 ----
    for (const zone of this.zones) {
      if (zone.cooldown > 0) zone.cooldown -= dt;
      else if (zone.warn <= 0 && zone.active <= 0) {
        zone.warn = WARN_TIME;
        zone.cooldown = zone.warnPeriod + zone.activeDuration;
        zone.warnMesh.visible = true;
        this.audio.enemyShoot();
        this.cb.onWarning(zone.warnText);
      }
    }
    for (const vent of this.vents) {
      if (vent.cooldown > 0) vent.cooldown -= dt;
      else if (vent.warn <= 0) {
        vent.warn = WARN_TIME;
        this.audio.enemyShoot();
        this.cb.onWarning(vent.warnText);
      }
    }
    for (const gust of this.gusts) {
      if (gust.cooldown > 0) gust.cooldown -= dt;
      else if (gust.warn <= 0 && gust.active <= 0) {
        gust.warn = 1.1;
        gust.cooldown = gust.period;
        this.audio.enemyShoot();
        this.cb.onWarning(gust.warnText);
      }
    }

    // ---- 危险区状态推进 ----
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.018);
    for (const zone of this.zones) {
      if (zone.warn > 0) {
        zone.warn -= dt;
        (zone.warnMesh.material as THREE.MeshBasicMaterial).opacity =
          0.12 + 0.38 * pulse;
        if (zone.warn <= 0) {
          zone.active = zone.activeDuration;
          zone.tickAcc = 0;
          zone.warnMesh.visible = false;
          zone.activeMesh.visible = true;
          this.audio.explosion();
          this.cb.onBurstFeedback(ZONE_STYLE[zone.kind].color);
        }
        continue;
      }
      if (zone.active > 0) {
        zone.active -= dt;
        (zone.activeMesh.material as THREE.MeshBasicMaterial).opacity =
          0.4 + 0.18 * pulse;
        const style = ZONE_STYLE[zone.kind];
        const inZone =
          Math.hypot(playerPos.x - zone.x, playerPos.z - zone.z) < zone.radius;
        if (inZone) {
          if (style.slow < 1) this.slowSources.push(style.slow);
          zone.tickAcc += dt;
          if (zone.tickAcc >= 0.5) {
            zone.tickAcc = 0;
            this.cb.onTickDamage(style.dmg);
            this.cb.onTickFeedback();
          }
        }
        if (zone.active <= 0) zone.activeMesh.visible = false;
      }
    }

    // ---- 喷口状态推进 ----
    for (const vent of this.vents) {
      if (vent.warn <= 0) continue;
      vent.warn -= dt;
      (vent.disc.material as THREE.MeshBasicMaterial).opacity =
        0.25 + 0.55 * pulse;
      if (vent.warn <= 0) this.fireVent(vent, playerPos);
    }

    // ---- 气流带状态推进 ----
    for (const gust of this.gusts) {
      if (gust.warn > 0) {
        gust.warn -= dt;
        (gust.strip.material as THREE.MeshBasicMaterial).opacity =
          0.25 + 0.5 * pulse;
        if (gust.warn <= 0) {
          gust.active = 0.55;
          this.audio.dash();
        }
        continue;
      }
      if (gust.active > 0) {
        gust.active -= dt;
        (gust.strip.material as THREE.MeshBasicMaterial).opacity = 0.85;
        if (Math.abs(playerPos.z - gust.z) < 1.5 && this.launchCooldown <= 0) {
          this.launchCooldown = 0.8;
          this.cb.onLaunch(0, gust.dir);
        }
        if (gust.active <= 0) {
          (gust.strip.material as THREE.MeshBasicMaterial).opacity = 0.12;
        }
      }
    }

    // ---- 减速汇总 ----
    const mul = this.slowSources.length ? Math.min(...this.slowSources) : 1;
    if (mul !== this.slowMul) {
      this.slowMul = mul;
      this.cb.setSlow(mul);
    }
  }

  /** 当前减速倍率(Game 每帧乘到玩家速度上)。 */
  get slow(): number {
    return this.slowMul;
  }

  /** 喷口爆发:光柱视效 + 半径判定伤害。 */
  private fireVent(vent: Vent, playerPos: THREE.Vector3): void {
    const color = vent.steam ? 0xcfe8ff : 0xff9a4a;
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.85, 3.4, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    beam.position.set(vent.x, 1.7, vent.z);
    this.root.add(beam);

    let life = 0.5;
    const fade = (): void => {
      life -= 0.016;
      (beam.material as THREE.MeshBasicMaterial).opacity = Math.max(0, life * 1.6);
      if (life <= 0) {
        this.root.remove(beam);
        beam.geometry.dispose();
        (beam.material as THREE.Material).dispose();
        return;
      }
      requestAnimationFrame(fade);
    };
    requestAnimationFrame(fade);

    vent.cooldown = vent.period;
    (vent.disc.material as THREE.MeshBasicMaterial).opacity = 0.12;

    // 距离判定:蒸汽口减速,能量口伤害
    const dist = Math.hypot(playerPos.x - vent.x, playerPos.z - vent.z);
    if (vent.steam) {
      if (dist < 2.6) this.slowSources.push(0.55);
      this.cb.onBurstFeedback(0xcfe8ff);
    } else if (dist < 2.8) {
      this.cb.onBurst(14, vent.x, vent.z, 2.8);
      this.cb.onBurstFeedback(0xff6a2a);
    }
  }

  private zone(
    kind: ZoneKind,
    x: number,
    z: number,
    radius: number,
    warnText: string
  ): void {
    const style = ZONE_STYLE[kind];
    const mk = (opacity: number): THREE.Mesh => {
      const mesh = new THREE.Mesh(
        new THREE.CircleGeometry(radius, 28),
        new THREE.MeshBasicMaterial({
          color: style.color,
          transparent: true,
          opacity,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, 0.045, z);
      mesh.visible = false;
      this.root.add(mesh);
      return mesh;
    };
    this.zones.push({
      kind,
      x,
      z,
      radius,
      warn: 0,
      active: 0,
      cooldown: Math.random() * 3 + 3, // 开局错峰,避免同时爆发
      warnPeriod: style.period,
      activeDuration: style.duration,
      tickAcc: 0,
      warnText,
      warnMesh: mk(0.2),
      activeMesh: mk(0.5),
    });
  }

  private vent(
    x: number,
    z: number,
    period: number,
    steam: boolean,
    warnText: string
  ): void {
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(1.1, 20),
      new THREE.MeshBasicMaterial({
        color: steam ? 0xcfe8ff : 0xff6a2a,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(x, 0.05, z);
    this.root.add(disc);
    this.vents.push({
      x,
      z,
      steam,
      warn: 0,
      cooldown: period * 0.5,
      period,
      warnText,
      disc,
    });
  }

  private gust(z: number, period: number, warnText: string): void {
    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 2.8),
      new THREE.MeshBasicMaterial({
        color: 0x7fd4ff,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(0, 0.05, z);
    this.root.add(strip);
    this.gusts.push({
      z,
      dir: z > 0 ? -1 : 1,
      warn: 0,
      active: 0,
      cooldown: period * 0.6,
      period,
      warnText,
      strip,
    });
  }

  private clear(): void {
    for (const child of [...this.root.children]) {
      this.root.remove(child);
      const mesh = child as THREE.Mesh;
      mesh.geometry?.dispose();
      const mat = mesh.material as THREE.Material | undefined;
      mat?.dispose();
    }
    this.zones = [];
    this.vents = [];
    this.gusts = [];
  }

  reset(): void {
    this.setActive(false);
    this.clear();
  }
}