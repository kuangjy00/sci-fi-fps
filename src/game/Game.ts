import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildArena, Arena, ARENA_LAYOUT_NAMES } from './Arena';
import { HazardSystem } from './Hazards';
import { Player } from './Player';
import { Weapon } from './Weapon';
import { EnemyManager } from './EnemyManager';
import { Enemy, EnemyKind, ELITE_AFFIX_META } from './Enemy';
import { Effects } from './Effects';
import { FloatText } from './FloatText';
import { Hud, ShopData, ShopUpgradeView } from './HUD';
import { AudioSystem } from './Audio';
import { TouchControls } from './TouchControls';
import {
  hashString,
  mulberry32,
  todayKey,
  pickWeightedBuff,
  schoolTotals,
  SYNERGY_DEFS,
  SCHOOL_META,
  SchoolId,
} from './Buffs';
import { FieldProps } from './FieldProps';
import { MISSION_META } from './Mission';
import {
  DEFAULT_WEAPON,
  getWeaponDef,
  WEAPON_DEFS,
  UPGRADE_DEFS,
  UpgradeId,
  WEAPON_UPGRADE,
  ITEM_DEFS,
  ITEM_MAX_STACK,
  ItemId,
} from './Weapons';
import { submitScore, getPlayerName } from '../leaderboard';
import {
  MAX_DELTA,
  DEFAULT_SENSITIVITY,
  SENSITIVITY_SCALE,
  TOUCH_LOOK_SCALE,
  MAX_PITCH,
  DASH,
  COMBO,
  COMBO_TIERS,
  BASE_FOV,
} from './constants';

type GameState =
  | 'menu'
  | 'playing'
  | 'paused'
  | 'dead'
  | 'shop'
  | 'board'
  | 'debug';

const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD'];

export class Game {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private clock = new THREE.Clock();

  private hud: Hud;
  private audio = new AudioSystem();
  private arena: Arena;
  private hazards: HazardSystem;
  private effects: Effects;
  private floatText: FloatText;
  /** M2:环境机制预警飘字节流(避免刷屏)。 */
  private hazardWarnTime = 0;
  /** M2:危险区持续伤害的音画节流。 */
  private hazardTickTime = 0;
  private player = new Player();
  private weapon: Weapon;
  private enemies: EnemyManager;
  /** M3:战场互动道具(能量桶/补给舱)。 */
  private fieldProps: FieldProps;

  private state: GameState = 'menu';
  private score = 0;
  private credits = 0;
  private ownedWeapons = new Set<string>([DEFAULT_WEAPON.id]);
  private equippedId = DEFAULT_WEAPON.id;
  private upgrades: Record<UpgradeId, number> = { damage: 0, health: 0, speed: 0 };
  private weaponLevels: Record<string, number> = {};
  private items: Record<ItemId, number> = { medkit: 0, shield: 0, overload: 0 };
  private shieldTime = 0;
  private overloadTime = 0;
  private sensitivity = DEFAULT_SENSITIVITY;
  private intermissionText: string | null = null;
  private buffs: Record<string, number> = {};
  /** M4:已激活协同与保底/节流状态。 */
  private synergies = new Set<string>();
  private grantsSinceSynergy = 0;
  /** M4:熔毁协同的命中蓄能。 */
  private meltCharge = 0;
  /** M4:相位猎手的剩余爆发弹数与窗口秒数。 */
  private phaseShots = 0;
  private phaseTime = 0;
  /** M4:燃烧中的敌人 → 剩余燃烧秒数。 */
  private burns = new Map<Enemy, number>();
  private burnTickTimer = 0;
  private lastZapSoundAt = 0;
  private synergyToastAt: Record<string, number> = {};
  /** 作弊面板:无敌开关,跨局保留。 */
  private godMode = false;
  /** B3:每日挑战模式(词缀/编成按日期种子固定)。 */
  private dailyMode = false;
  private lastLayout = -1;
  private debugReturn: GameState = 'menu';
  private konamiIdx = 0;
  private static readonly KONAMI = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'KeyB',
    'KeyA',
  ] as const;

  private streak = 0;
  private comboTimer = 0;
  private comboWindow: number = COMBO.window;
  private lastTapCode = '';
  private lastTapTime = 0;
  /** M1:每次冲刺只播报一次「闪避」。 */
  private dodgeShown = false;
  /** M1:上一帧冲刺冷却比例,用于检测冷却完毕。 */
  private prevDashFrac = 0;
  /** M1:主菜单/结算的背景运镜计时。 */
  private menuTime = 0;
  /** M1:桌面 Bloom 后处理(手机低配路径为 null)。 */
  private composer: EffectComposer | null = null;

  private keys = new Set<string>();
  private firing = false;
  private rafId = 0;
  private disposed = false;
  private isTouch = window.matchMedia('(pointer: coarse)').matches;
  private touchControls: TouchControls | null = null;
  private touchMove = { x: 0, y: 0, sprint: false };

  constructor(container: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    // M1:手机画质降级路径 — 触屏设备限制 DPR 到 1.5
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, this.isTouch ? 1.5 : 2)
    );
    container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(
      BASE_FOV,
      window.innerWidth / window.innerHeight,
      0.05,
      300
    );
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);

    this.arena = buildArena(this.scene);
    this.effects = new Effects(this.scene);
    // M1:手机粒子减半,桌面保持完整特效
    if (this.isTouch) this.effects.particleMul = 0.5;

    // M2:环境机制系统(伤害复用玩家受击结算,保留无敌/护盾逻辑)
    this.hazards = new HazardSystem(this.scene, this.audio, {
      onTickDamage: (amount) => this.hazardDamage(amount, true),
      onBurst: (amount, x, z, radius) => {
        const d = Math.hypot(
          this.player.position.x - x,
          this.player.position.z - z
        );
        if (d < radius) this.hazardDamage(amount, false);
      },
      setSlow: (mul) => {
        this.player.hazardSlow = mul;
      },
      onLaunch: (dirX, dirZ) => {
        this.player.launch(dirX, dirZ);
        this.audio.dash();
        this.floatTextAtView('被气流弹飞!', '#7fd4ff');
      },
      onWarning: (text) => this.hazardWarning(text),
      onBurstFeedback: () => {
        this.player.addShake();
      },
      onTickFeedback: () => {
        // 节流:每 1 秒最多一次受击音画,避免持续掉血刷屏
        if (this.hazardTickTime > 0) return;
        this.hazardTickTime = 1;
        this.audio.playerHit();
        this.hud.damageFlash();
        this.floatTextAtView('环境危险!', '#ff8d7a');
      },
    });

    // M1:桌面专属 Bloom 后处理;手机直接走 renderer 低配路径
    if (!this.isTouch) {
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.composer.addPass(
        new UnrealBloomPass(
          new THREE.Vector2(window.innerWidth, window.innerHeight),
          0.45,
          0.35,
          0.6
        )
      );
      this.composer.addPass(new OutputPass());
    }
    this.floatText = new FloatText(this.scene);
    this.weapon = new Weapon(this.camera, this.effects, this.audio);
    this.weapon.setCollidables(this.arena.collidables);
    this.enemies = new EnemyManager(this.scene, this.effects);

    // M3:战场互动道具 — 能量桶爆炸伤害敌人并可能波及玩家;补给舱给随机强化
    this.fieldProps = new FieldProps(this.scene, {
      onBarrelDestroyed: (pos) => {
        this.audio.explosion();
        this.player.addShake();
        this.enemies.damageArea(pos, 3.4, 50 + this.enemies.wave * 10);
        this.enemies.dropCredits(pos, 40 + this.enemies.wave * 8);
        this.fieldProps.chainExplode(pos, 3.5);
        const d = Math.hypot(
          this.player.position.x - pos.x,
          this.player.position.z - pos.z
        );
        if (d < 3) this.hazardDamage(18, false);
      },
      onPodCollected: (pos) => {
        this.audio.pickup();
        this.player.heal(20);
        this.floatText.add(pos, '补给舱已开启', '#6dff5e', 0.9);
        this.grantRandomBuff();
      },
    });

    this.hud = new Hud({
      onStart: () => {
        this.dailyMode = false;
        this.enterFullscreen();
        this.requestLock();
      },
      onDailyStart: () => {
        this.dailyMode = true;
        this.enterFullscreen();
        this.requestLock();
      },
      onRestart: () => {
        this.enterFullscreen();
        this.requestLock();
      },
      onResume: () => this.requestLock(),
      onShopClose: () => this.closeShop(),
      onBuy: (id) => this.buyWeapon(id),
      onEquip: (id) => this.equipWeapon(id),
      onUpgrade: (id) => this.buyUpgrade(id as UpgradeId),
      onWeaponUpgrade: (id) => this.buyWeaponUpgrade(id),
      onBuyItem: (id) => this.buyItem(id),
      onUseItem: (id) => this.useItem(id),
      onSensitivity: (v) => this.setSensitivity(v),
      onShopTab: () => this.audio.uiClick(),
      onShowBoard: () => this.showBoard(),
      onHideBoard: () => this.hideBoard(),
    });
    this.hud.setSensitivity(
      Math.round(DEFAULT_SENSITIVITY / SENSITIVITY_SCALE)
    );

    if (this.isTouch) {
      document.body.classList.add('touch');
      this.touchControls = new TouchControls({
        onMove: (x, y, sprint) => {
          this.touchMove.x = x;
          this.touchMove.y = y;
          this.touchMove.sprint = sprint;
        },
        onLook: (dx, dy) => {
          if (this.state !== 'playing') return;
          this.player.look(
            dx * TOUCH_LOOK_SCALE,
            dy,
            this.sensitivity,
            MAX_PITCH
          );
        },
        onFire: (down) => {
          this.firing = down && this.state === 'playing';
        },
        onJump: () => {
          if (this.state === 'playing' && this.player.jump()) {
            this.audio.jump();
          }
        },
        onReload: () => {
          if (this.state === 'playing') this.weapon.startReload();
        },
        onDash: () => {
          if (this.state !== 'playing') return;
          const dir = this.currentWishDir();
          if (this.player.tryDash(dir.x, dir.z)) this.onDashStarted(dir);
        },
        onShop: () => {
          if (this.state === 'playing') this.openShop();
        },
        onPause: () => {
          this.pause();
        },
      });
    }

    this.wireEnemyCallbacks();
    this.addListeners();
    if (localStorage.getItem('sfsf-music') === '0') {
      this.audio.setMusicEnabled(false);
    }
    (document.getElementById('btn-music') as HTMLElement).addEventListener(
      'click',
      () => this.toggleMusic()
    );
    this.updateMusicLabel();

    // 作弊面板按钮(入口隐藏:↑↑↓↓←→←→BA)
    for (const btn of document.querySelectorAll('[data-dbg]')) {
      const el = btn as HTMLElement;
      el.addEventListener('click', () => this.debugAction(el.dataset.dbg ?? ''));
    }
    (document.getElementById('btn-debug-close') as HTMLElement).addEventListener(
      'click',
      () => this.closeDebug()
    );
    // 点击面板空白处关闭(与暂停界面一致,也保证关闭时拿到用户手势用于指针锁定)
    (document.getElementById('overlay-debug') as HTMLElement).addEventListener(
      'click',
      (e) => {
        if ((e.target as HTMLElement).closest('button, input, label')) return;
        this.closeDebug();
      }
    );
    this.hud.setOverlay('start');
    this.hud.setShowHud(false);

    this.tick();
  }

  // ---------------- 状态机 ----------------

  private requestLock(): void {
    this.audio.unlock();
    this.hud.lockHint(null);
    if (this.isTouch) {
      // 触屏没有指针锁定,直接推进状态机
      this.applyLockSuccess();
      return;
    }
    try {
      const result = this.renderer.domElement.requestPointerLock() as unknown;
      if (result instanceof Promise) {
        result.catch(() => {
          this.hud.lockHint('指针锁定失败,请再试一次');
        });
      }
    } catch {
      this.hud.lockHint('指针锁定失败,请再试一次');
    }
  }

  /** 触屏设备开局进入全屏并尝试锁定横屏,去掉浏览器地址栏占的空间。 */
  private enterFullscreen(): void {
    if (!this.isTouch || document.fullscreenElement) return;
    const el = document.documentElement;
    if (!el.requestFullscreen) return;
    el.requestFullscreen()
      .then(() => {
        const so = screen.orientation as unknown as {
          lock?: (orientation: string) => Promise<void>;
        };
        so.lock?.('landscape')?.catch(() => {});
      })
      .catch(() => {});
  }

  /** 锁定成功(或触屏等效操作)后的状态推进。 */
  private applyLockSuccess(): void {
    if (this.state === 'menu' || this.state === 'dead') {
      this.beginPlay();
    } else if (this.state === 'paused') {
      this.resume();
    } else if (this.state === 'shop') {
      this.state = 'playing';
      this.hud.setOverlay('none');
      this.blurActiveElement();
      this.touchControls?.setVisible(true);
    } else if (this.state === 'debug') {
      // 从作弊面板返回战局
      this.state = 'playing';
      this.hud.setOverlay('none');
      this.blurActiveElement();
      this.touchControls?.setVisible(true);
    }
  }

  private beginPlay(): void {
    this.resetRun();

    // B4:场地布局 — 普通模式随机换图,每日挑战按日期种子固定
    if (this.dailyMode) {
      const seed = hashString(todayKey());
      this.enemies.setRng(mulberry32(seed));
      // M3:任务类型用独立派生种子,保证每日挑战可复现
      this.enemies.setMissionSeed(seed);
      this.arena.setLayout(seed % ARENA_LAYOUT_NAMES.length);
    } else {
      this.enemies.setRng(null);
      this.enemies.setMissionSeed(null);
      let idx = Math.floor(Math.random() * ARENA_LAYOUT_NAMES.length);
      if (idx === this.lastLayout) idx = (idx + 1) % ARENA_LAYOUT_NAMES.length;
      this.lastLayout = idx;
      this.arena.setLayout(idx);
    }

    // M2:环境机制随地图重建并激活
    this.hazards.setLayout(ARENA_LAYOUT_NAMES.indexOf(this.arena.layoutName));
    this.hazards.setActive(true);

    this.state = 'playing';
    this.hud.setOverlay('none');
    this.hud.setShowHud(true);
    this.hud.waveBanner(
      this.dailyMode
        ? `每日挑战 · ${this.arena.layoutName}`
        : `准备战斗 · ${this.arena.layoutName}`
    );
    this.blurActiveElement();
    this.touchControls?.setVisible(true);
  }

  private pause(): void {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.firing = false;
    this.audio.updateMusic(0);
    this.keys.clear();
    this.touchControls?.setVisible(false);
    this.hud.setOverlay('pause');
  }

  private resume(): void {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.hud.setOverlay('none');
    this.blurActiveElement();
    this.touchControls?.setVisible(true);
  }

  private openShop(): void {
    if (this.state !== 'playing') return;
    this.state = 'shop';
    this.firing = false;
    this.keys.clear();
    this.audio.uiClick();
    this.touchControls?.setVisible(false);
    document.exitPointerLock();
    this.hud.shopMessage(null);
    this.renderShopUI();
    this.hud.setOverlay('shop');
  }

  private closeShop(): void {
    if (this.state !== 'shop') return;
    this.audio.uiClick();
    this.requestLock();
    // 桌面端界面在重新锁定成功后才关闭(见 onPointerLockChange);触屏在 requestLock 内直接恢复
  }

  // ---------------- 强化模块(波次清除自动发放) ----------------

  private grantRandomBuff(): void {
    const totals = schoolTotals(this.buffs);
    // M4 轻保底:连续多次发放仍无协同成型时,强制向最接近成型的流派倾斜
    this.grantsSinceSynergy++;
    let force: SchoolId | null = null;
    if (this.synergies.size === 0 && this.grantsSinceSynergy >= 4) {
      let best: SchoolId = 'volt';
      for (const s of ['melt', 'phase'] as SchoolId[]) {
        if (totals[s] > totals[best]) best = s;
      }
      force = best;
    }
    const def = pickWeightedBuff(
      () => this.enemies.nextRandom(),
      totals,
      force
    );
    this.buffs[def.id] = (this.buffs[def.id] ?? 0) + 1;
    if (def.id === 'maxhp') {
      this.player.maxHp += 20;
      this.player.heal(20);
    }
    this.applyBuffs();
    this.audio.upgrade();
    const count = this.buffs[def.id];
    this.floatTextAtView(
      `${def.icon} 获得强化:${def.name}${count > 1 ? ` ×${count}` : ''}`,
      '#6ff7d2'
    );
    if (def.school) {
      totals[def.school]++;
      this.checkSynergyActivation(totals);
    }
  }

  /** M4:流派模块凑齐阈值即永久激活协同(只触发一次)。 */
  private checkSynergyActivation(totals: Record<SchoolId, number>): void {
    for (const def of SYNERGY_DEFS) {
      if (this.synergies.has(def.id)) continue;
      if (totals[def.school] < def.threshold) continue;
      this.synergies.add(def.id);
      this.grantsSinceSynergy = 0;
      const meta = SCHOOL_META[def.school];
      this.audio.synergyActive();
      this.floatTextAtView(
        `${meta.icon} 流派构筑成型:${def.name} — ${def.desc}`,
        meta.color
      );
    }
  }

  /** M4:协同触发提示(1.2 秒节流,避免高频战斗刷屏)。 */
  private synergyToast(id: string, text: string, color: string): void {
    const now = performance.now();
    if ((this.synergyToastAt[id] ?? 0) > now - 1200) return;
    this.synergyToastAt[id] = now;
    this.floatTextAtView(text, color);
  }

  // ---------------- 作弊面板(隐藏入口:↑↑↓↓←→←→BA) ----------------

  private openDebug(): void {
    const s = this.state;
    if (
      s !== 'menu' &&
      s !== 'paused' &&
      s !== 'playing' &&
      s !== 'shop' &&
      s !== 'dead'
    )
      return;
    this.debugReturn = s;
    this.state = 'debug';
    this.firing = false;
    this.keys.clear();
    if (document.pointerLockElement) document.exitPointerLock();
    this.touchControls?.setVisible(false);
    const waveInput = document.getElementById(
      'dbg-wave'
    ) as HTMLInputElement | null;
    if (waveInput) waveInput.value = String(Math.max(1, this.enemies.wave + 1));
    this.hud.setOverlay('debug');
    this.hud.debugMessage('');
  }

  private closeDebug(): void {
    if (this.state !== 'debug') return;
    this.audio.uiClick();
    const back = this.debugReturn;
    this.blurActiveElement();
    if (back === 'playing') {
      // 重新锁定指针后由 applyLockSuccess 恢复战局
      this.requestLock();
    } else {
      this.state = back;
      this.hud.setOverlay(
        back === 'dead' ? 'dead' : back === 'shop' ? 'shop' : back === 'paused' ? 'pause' : 'start'
      );
      this.touchControls?.setVisible(false);
    }
  }

  private debugAction(action: string): void {
    const hasRun =
      this.debugReturn === 'playing' ||
      this.debugReturn === 'paused' ||
      this.debugReturn === 'shop';
    const needRun = (): boolean => {
      if (hasRun) return true;
      this.hud.debugMessage('请先开始游戏(或使用"跳转"直接开局)');
      this.audio.deny();
      return false;
    };

    switch (action) {
      case 'jump':
      case 'next': {
        this.audio.uiClick();
        let n = this.enemies.wave + 1;
        if (action === 'jump') {
          const input = document.getElementById(
            'dbg-wave'
          ) as HTMLInputElement | null;
          n = Math.max(1, Math.min(99, Math.floor(Number(input?.value)) || n));
        }
        if (this.debugReturn === 'menu' || this.debugReturn === 'dead') {
          // 直接开一局并跳到目标波次
          this.beginPlay();
          this.enemies.debugStartWave(n);
          this.requestLock();
        } else {
          this.enemies.debugStartWave(n);
          this.closeDebug();
        }
        break;
      }
      case 'credits': {
        if (!needRun()) break;
        this.credits += 2000;
        this.audio.purchase();
        this.hud.debugMessage('+2000 积分');
        break;
      }
      case 'unlock': {
        if (!needRun()) break;
        for (const def of WEAPON_DEFS) this.ownedWeapons.add(def.id);
        this.audio.purchase();
        this.hud.debugMessage('已解锁全部武器(商店可直接购买)');
        break;
      }
      case 'god': {
        this.godMode = !this.godMode;
        this.hud.setDebugGod(this.godMode);
        this.audio.uiClick();
        this.hud.debugMessage(this.godMode ? '无敌已开启' : '无敌已关闭');
        break;
      }
      case 'clear': {
        if (!needRun()) break;
        for (const e of [...this.enemies.enemies]) {
          this.enemies.applyDamage(e, 1e9);
        }
        this.enemies.debugClearQueue();
        this.audio.explosion();
        this.hud.debugMessage('已清场');
        break;
      }
      case 'heal': {
        if (!needRun()) break;
        this.player.hp = this.player.maxHp;
        this.weapon.ammo = this.weapon.def.magSize;
        this.audio.pickup();
        this.hud.debugMessage('生命与弹药已补满');
        break;
      }
      default:
        break;
    }
  }

  private applyBuffs(): void {
    const b = this.buffs;
    this.weapon.fireRateMul = 1 / (1 + 0.08 * (b.rate ?? 0));
    this.weapon.reloadMul = 1 / (1 + 0.25 * (b.reload ?? 0));
    this.player.buffSpeedMul = 1 + 0.08 * (b.speed ?? 0);
    this.player.dashCdMul = Math.pow(0.8, b.dash ?? 0);
    this.enemies.dropBonusMul = 1 + 0.6 * (b.drop ?? 0);
    this.enemies.pickupMul = 1 + 0.6 * (b.magnet ?? 0);
  }

  // ---------------- A4:音乐开关 ----------------

  private toggleMusic(): void {
    const on = !this.audio.musicOn;
    this.audio.setMusicEnabled(on);
    localStorage.setItem('sfsf-music', on ? '1' : '0');
    this.updateMusicLabel();
  }

  private updateMusicLabel(): void {
    const btn = document.getElementById('btn-music') as HTMLElement | null;
    if (btn) btn.textContent = `音乐：${this.audio.musicOn ? '开' : '关'}`;
  }

  private boardReturn: 'menu' | 'dead' = 'menu';

  private showBoard(): void {
    if (this.state !== 'menu' && this.state !== 'dead') return;
    this.boardReturn = this.state;
    this.state = 'board';
    this.audio.uiClick();
    this.hud.setOverlay('board');
    this.hud.loadBoard();
  }

  private hideBoard(): void {
    if (this.state !== 'board') return;
    this.audio.uiClick();
    this.state = this.boardReturn;
    this.hud.setOverlay(this.boardReturn === 'dead' ? 'dead' : 'start');
  }

  private gameOver(): void {
    this.state = 'dead';
    this.firing = false;
    this.audio.updateMusic(0);
    this.keys.clear();
    this.touchControls?.setVisible(false);
    document.exitPointerLock();
    this.audio.explosion();

    // B3:每日挑战本地最佳成绩
    let dailyInfo: string | undefined;
    if (this.dailyMode) {
      const key = `sfsf-daily-${todayKey()}`;
      const prev = Number(localStorage.getItem(key) ?? 0);
      if (this.score > prev) {
        localStorage.setItem(key, String(this.score));
        dailyInfo = prev > 0 ? `刷新今日最佳!原最佳 ${prev}` : '今日最佳成绩已记录';
      } else {
        dailyInfo = `今日最佳 ${prev}`;
      }
    }
    this.hud.finalScore(this.score, this.enemies.wave, dailyInfo);
    this.hud.setOverlay('dead');
    this.submitScoreAsync();
  }

  /** 死亡后自动把成绩上报排行榜(失败静默,不影响游戏)。 */
  private submitScoreAsync(): void {
    if (this.score <= 0) return;
    submitScore(getPlayerName(), this.score, this.enemies.wave)
      .then((rank) => {
        if (rank !== null) this.hud.scoreRank(rank);
      })
      .catch(() => undefined);
  }

  private resetRun(): void {
    this.score = 0;
    this.credits = 0;
    this.ownedWeapons = new Set([DEFAULT_WEAPON.id]);
    this.equippedId = DEFAULT_WEAPON.id;
    this.upgrades = { damage: 0, health: 0, speed: 0 };
    this.weaponLevels = {};
    this.items = { medkit: 0, shield: 0, overload: 0 };
    this.shieldTime = 0;
    this.overloadTime = 0;
    this.buffs = {};
    this.applyBuffs();
    // M4:协同/爆发/燃烧状态整局重置
    this.synergies.clear();
    this.grantsSinceSynergy = 0;
    this.meltCharge = 0;
    this.phaseShots = 0;
    this.phaseTime = 0;
    this.burns.clear();
    this.burnTickTimer = 0;
    this.synergyToastAt = {};
    this.hud.setBuild(null);
    this.hud.setModifier(null);
    this.streak = 0;
    this.comboTimer = 0;
    this.comboWindow = COMBO.window;
    this.dodgeShown = false;
    this.prevDashFrac = 0;
    this.intermissionText = null;
    this.player.reset();
    this.weapon.setDefinition(DEFAULT_WEAPON);
    this.enemies.reset();
    this.effects.reset();
    this.floatText.reset();
    this.hazards.reset();
    this.fieldProps.clear();
    this.player.hazardSlow = 1;
    this.hud.setCombo(null, 1);
    this.hud.setBoss(null, 1);
    this.hud.setMission(null);
  }

  private blurActiveElement(): void {
    (document.activeElement as HTMLElement | null)?.blur();
  }

  // ---------------- 商店 ----------------

  private buildShopData(): ShopData {
    const upgrades: ShopUpgradeView[] = UPGRADE_DEFS.map((def) => {
      const level = this.upgrades[def.id];
      return {
        id: def.id,
        name: def.name,
        desc: def.desc,
        level,
        maxLevel: def.maxLevel,
        cost: level >= def.maxLevel ? null : def.cost(level),
      };
    });
    return {
      credits: this.credits,
      owned: this.ownedWeapons,
      equippedId: this.equippedId,
      upgrades,
      weaponLevels: this.weaponLevels,
      items: this.items,
      wave: this.enemies.wave,
    };
  }

  private renderShopUI(): void {
    this.hud.renderShop(this.buildShopData());
  }

  private buyWeapon(id: string): void {
    const def = getWeaponDef(id);
    if (!def || this.ownedWeapons.has(id)) return;
    if (this.enemies.wave < def.unlockWave) {
      this.audio.deny();
      this.hud.shopMessage(`该武器第 ${def.unlockWave} 波后解锁`);
      return;
    }
    if (this.credits < def.cost) {
      this.audio.deny();
      this.hud.shopMessage('积分不足');
      return;
    }
    this.credits -= def.cost;
    this.ownedWeapons.add(id);
    this.audio.purchase();
    this.equipWeapon(id, true);
  }

  private equipWeapon(id: string, silent = false): void {
    const def = getWeaponDef(id);
    if (!def || !this.ownedWeapons.has(id)) return;
    this.equippedId = id;
    this.weapon.setDefinition(def);
    this.weapon.setLevel(this.weaponLevels[id] ?? 0);
    if (!silent) this.audio.uiClick();
    this.renderShopUI();
  }

  private buyWeaponUpgrade(id: string): void {
    const def = getWeaponDef(id);
    if (!def || !this.ownedWeapons.has(id)) return;
    const level = this.weaponLevels[id] ?? 0;
    if (level >= WEAPON_UPGRADE.maxLevel) return;
    const cost = WEAPON_UPGRADE.cost(level);
    if (this.credits < cost) {
      this.audio.deny();
      this.hud.shopMessage('积分不足');
      return;
    }
    this.credits -= cost;
    this.weaponLevels[id] = level + 1;
    if (id === this.equippedId) this.weapon.setLevel(level + 1);
    // M4:达成武器进化节点时明确播报
    if (def.evolve && level + 1 === def.evolve.level) {
      this.audio.synergyActive();
      this.floatTextAtView(
        `武器进化:${def.name} → ${def.evolve.name}(${def.evolve.desc})`,
        '#ffd166'
      );
    }
    this.audio.upgrade();
    this.renderShopUI();
  }

  private buyItem(id: ItemId): void {
    const def = ITEM_DEFS.find((d) => d.id === id);
    if (!def) return;
    if (this.items[id] >= ITEM_MAX_STACK) {
      this.audio.deny();
      this.hud.shopMessage('该类道具已达携带上限');
      return;
    }
    if (this.credits < def.cost) {
      this.audio.deny();
      this.hud.shopMessage('积分不足');
      return;
    }
    this.credits -= def.cost;
    this.items[id] += 1;
    this.audio.purchase();
    this.renderShopUI();
  }

  private useItem(id: ItemId): void {
    if (this.state !== 'playing') return;
    if (this.items[id] <= 0) {
      this.audio.deny();
      return;
    }
    if (id === 'medkit') {
      if (this.player.hp >= this.player.maxHp) {
        this.audio.deny();
        this.floatTextAtView('生命已满');
        return;
      }
      this.player.heal(50);
      this.audio.pickup();
      this.floatTextAtView('+50 生命', '#6dff5e');
    } else if (id === 'shield') {
      this.shieldTime = 6;
      this.audio.upgrade();
      this.floatTextAtView('能量护盾 6 秒 · 无限弹药', '#7df3ff');
    } else if (id === 'overload') {
      this.overloadTime = 8;
      this.audio.upgrade();
      this.floatTextAtView('伤害翻倍 8 秒', '#ffd166');
    }
    this.items[id] -= 1;
  }

  /** M2:环境机制伤害 — 复用玩家受击结算(无敌帧/护盾/死亡统一处理)。
   * tick=true 为危险区持续伤害(音画已由 onTickFeedback 节流)。 */
  private hazardDamage(amount: number, tick: boolean): void {
    if (this.state !== 'playing') return;
    if (this.godMode) return;
    if (this.player.isInvulnerable) return;
    if (this.shieldTime > 0) return;
    if (!tick) {
      this.audio.playerHit();
      this.player.addShake();
      this.hud.damageFlash();
    }
    if (this.player.takeDamage(amount)) {
      this.gameOver();
    }
  }

  /** M2:机制预警飘字(1.2 秒节流,避免多机制同时预警刷屏)。 */
  private hazardWarning(text: string): void {
    if (this.hazardWarnTime > 0) return;
    this.hazardWarnTime = 1.2;
    this.floatTextAtView(`⚠ ${text}`, '#ffc857');
  }

  /** 在视野前方生成飘字,让玩家在屏幕中央附近看到提示。 */
  private floatTextAtView(text: string, color = '#ffffff'): void {
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    const pos = this.camera.position.clone().addScaledVector(dir, 2.5);
    pos.y += 0.3;
    this.floatText.add(pos, text, color, 0.9);
  }

  private buyUpgrade(id: UpgradeId): void {
    const def = UPGRADE_DEFS.find((u) => u.id === id);
    if (!def) return;
    const level = this.upgrades[id];
    if (level >= def.maxLevel) return;
    const cost = def.cost(level);
    if (this.credits < cost) {
      this.audio.deny();
      this.hud.shopMessage('积分不足');
      return;
    }
    this.credits -= cost;
    this.upgrades[id] = level + 1;

    if (id === 'health') {
      this.player.maxHp += 20;
      this.player.heal(20);
    } else if (id === 'speed') {
      this.player.speedMul = 1 + this.upgrades.speed * 0.06;
    }

    this.audio.upgrade();
    this.renderShopUI();
  }

  private setSensitivity(displayValue: number): void {
    this.sensitivity = displayValue * SENSITIVITY_SCALE;
    this.hud.setSensitivity(displayValue);
  }

  // ---------------- 连杀 ----------------

  /** M1:冲刺成功 — 音效 + 速度线拖尾 + 重置闪避播报。 */
  private onDashStarted(dir: { x: number; z: number }): void {
    this.audio.dash();
    this.effects.addDashStreaks(this.camera.position, dir.x, dir.z);
    this.dodgeShown = false;
    // M4 相位猎手:冲刺后进入相位爆发窗口(4 发/3 秒)
    if (this.synergies.has('phase')) {
      this.phaseShots = 4;
      this.phaseTime = 3;
      this.audio.phaseBurst();
      this.effects.addRing(this.player.position, 0x6ff7d2, 1.8);
      this.synergyToast(
        'phase',
        '💠 相位猎手:接下来 4 发相位暴击',
        '#6ff7d2'
      );
    }
  }

  /** M4:敌人胸腔位置(电弧/燃烧的特效锚点)。 */
  private enemyChest(e: Enemy): THREE.Vector3 {
    const p = e.group.position;
    return new THREE.Vector3(p.x, 1.0 * e.stats.scale, p.z);
  }

  /** M4:在 range 内找距 from 最近、未被本次连锁命中的活敌人。 */
  private nearestEnemyExcluding(
    from: Enemy,
    excluded: Set<Enemy>,
    range: number
  ): Enemy | null {
    let best: Enemy | null = null;
    let bestD = range;
    const fx = from.group.position.x;
    const fz = from.group.position.z;
    for (const e of this.enemies.enemies) {
      if (e === from || excluded.has(e) || e.hp <= 0) continue;
      const d = Math.hypot(
        e.group.position.x - fx,
        e.group.position.z - fz
      );
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    return best;
  }

  /** M4 雷暴连锁:电弧从命中敌人弹跳至多 3 次,伤害逐跳衰减。
   * 连锁伤害走 applyDamage,不会再次触发连锁/熔毁,防止滚雪球。 */
  private chainLightning(from: Enemy, baseDamage: number): void {
    const used = new Set<Enemy>([from]);
    let current = from;
    let prevPos = this.enemyChest(current);
    let dmg = baseDamage * 0.45;
    let jumps = 0;
    for (let i = 0; i < 3; i++) {
      const next = this.nearestEnemyExcluding(current, used, 6);
      if (!next) break;
      const pos = this.enemyChest(next);
      this.effects.addTracer(prevPos, pos, 0x9fd8ff, 0.018, 0.12);
      this.effects.addSparks(pos, 0x7df3ff, 4);
      used.add(next);
      this.enemies.applyDamage(next, dmg);
      jumps++;
      dmg *= 0.62;
      current = next;
      prevPos = pos;
    }
    if (jumps === 0) return;
    const now = performance.now();
    if (now - this.lastZapSoundAt > 90) {
      this.audio.chainZap();
      this.lastZapSoundAt = now;
    }
    this.synergyToast('chain', '⚡ 雷暴连锁', '#7df3ff');
  }

  /** M4 熔毁爆破:范围爆炸并点燃 4 秒(每 0.5 秒跳烧)。 */
  private meltdownBlast(point: THREE.Vector3): void {
    const blastPos = new THREE.Vector3(
      point.x,
      Math.max(0.6, point.y),
      point.z
    );
    this.effects.addExplosion(blastPos, 2.4);
    this.effects.addRing(point, 0xff6a2a, 3.4);
    this.enemies.damageArea(point, 3.4, this.weapon.def.damage * 0.7);
    for (const e of this.enemies.enemies) {
      if (e.hp <= 0) continue;
      const d = Math.hypot(
        e.group.position.x - point.x,
        e.group.position.z - point.z
      );
      if (d < 3.4) this.burns.set(e, 4);
    }
    this.audio.meltdown();
    this.synergyToast('meltdown', '🔥 熔毁爆破', '#ff8c42');
  }

  private comboMult(): number {
    // M1:基础倍率 + 连杀档位加成(双杀起小幅,十连后显著)
    let bonus = 0;
    for (const tier of COMBO_TIERS) {
      if (this.streak >= tier.kills) bonus = tier.bonus;
    }
    return (
      1 +
      Math.min(Math.max(this.streak - 1, 0), COMBO.maxStacks) * COMBO.step +
      bonus
    );
  }

  private baseKillReward(kind: EnemyKind, wave: number): number {
    switch (kind) {
      case 'scout':
        return 80 + wave * 8;
      case 'tank':
        return 220 + wave * 20;
      case 'kamikaze':
        return 120 + wave * 12;
      case 'sentinel':
        return 160 + wave * 14;
      case 'splitter':
        return 180 + wave * 16;
      case 'boss':
        return 1000 + wave * 100;
      default:
        return 100 + wave * 10;
    }
  }

  // ---------------- 敌人回调 ----------------

  private wireEnemyCallbacks(): void {
    this.enemies.onPlayerDamage = (damage) => {
      if (this.state !== 'playing') return;
      if (this.godMode) return;
      // M1:冲刺无敌帧 — 期间免疫伤害并播报一次「闪避」
      if (this.player.isInvulnerable) {
        if (!this.dodgeShown) {
          this.dodgeShown = true;
          this.floatTextAtView('闪避!', '#6ff7d2');
          this.audio.dashReady();
        }
        return;
      }
      if (this.shieldTime > 0) {
        this.audio.uiClick();
        return;
      }
      this.audio.playerHit();
      this.player.addShake();
      this.hud.damageFlash();
      if (this.player.takeDamage(damage)) {
        this.gameOver();
      }
    };

    this.enemies.onEnemyShoot = () => {
      if (this.state === 'playing') this.audio.enemyShoot();
    };

    this.enemies.onEnemyKilled = (kind, wave, pos, affix) => {
      this.streak++;
      this.comboWindow = COMBO.window + 1.5 * (this.buffs.combo ?? 0);
      this.comboTimer = this.comboWindow;
      // M1:连杀档位播报(双杀/三连杀/五连杀…),档位越高音效越亮
      const tierIdx = COMBO_TIERS.findIndex((t) => t.kills === this.streak);
      if (tierIdx >= 0) {
        this.hud.comboCallout(COMBO_TIERS[tierIdx].label, this.streak);
        this.audio.comboTier(tierIdx);
      }
      const mult = this.comboMult();
      // M5:精英词缀敌人奖励 ×2.5
      const eliteMul = affix ? 2.5 : 1;
      const gain = Math.round(
        this.baseKillReward(kind, wave) * mult * this.enemies.rewardMul * eliteMul
      );
      if (affix) {
        this.audio.comboTier(3);
        this.floatTextAtView(
          `精英讨伐:${ELITE_AFFIX_META[affix].name} 奖励 ×2.5`,
          ELITE_AFFIX_META[affix].css
        );
      }
      this.score += gain;
      this.credits += gain;
      this.audio.enemyDeath();
      this.floatText.add(
        new THREE.Vector3(pos.x, pos.y + 1.8, pos.z),
        `+${gain}`,
        '#ffd166'
      );
      // A3:近距离击杀回血,鼓励贴脸进攻而不是架枪
      const closeHeal = 6 * (this.buffs.closeheal ?? 0);
      if (closeHeal > 0 && pos.distanceTo(this.player.position) < 6) {
        this.player.heal(closeHeal);
        this.floatText.add(
          new THREE.Vector3(pos.x, pos.y + 1.2, pos.z),
          `+${closeHeal} 生命`,
          '#6dff5e',
          0.8
        );
      }
      this.hud.setCombo(this.streak >= 2 ? this.streak : null, mult);
    };

    this.enemies.onWaveClear = (wave) => {
      const bonus = Math.round(
        (200 + wave * 100) *
          (1 + 0.5 * (this.buffs.waveclear ?? 0)) *
          this.enemies.rewardMul
      );
      this.score += bonus;
      this.credits += bonus;
      this.audio.waveClear();
      this.hud.waveBanner(`波次清除 +${bonus}`);
      this.grantRandomBuff();
    };

    // M5:BOSS 三阶段切换 — 停顿+号角+横幅提示,不锁玩家
    this.enemies.onBossPhase = (phase) => {
      this.audio.bossPhase();
      this.player.addShake();
      const bossPos = this.enemies.boss?.group.position;
      if (bossPos) this.effects.addRing(bossPos, 0xb46bff, 7);
      if (phase === 2) {
        this.hud.waveBanner('BOSS 第二阶段');
        this.floatTextAtView('BOSS 解锁:锁定激光 与 轨道轰炸 — 看预警躲!', '#ff5d7a');
      } else {
        this.hud.damageFlash();
        this.hud.waveBanner('BOSS 最终阶段 · 狂暴!');
        this.floatTextAtView('BOSS 陷入狂暴:移速射速提升,弹幕成环', '#ff2244');
      }
    };

    // M5:精英登场/破盾/BOSS 攻击预警的即时反馈
    this.enemies.onEliteSpawn = (affix) => {
      const meta = ELITE_AFFIX_META[affix];
      this.audio.eliteSpawn();
      this.floatTextAtView(
        `⚠ 精英敌人:${meta.name} — ${meta.desc}`,
        meta.css
      );
    };

    this.enemies.onShieldBreak = () => {
      this.audio.shieldBreak();
    };

    this.enemies.onLaserFire = () => {
      this.audio.laserFire();
    };

    this.enemies.onBossWarn = (kind) => {
      if (kind === 'laser') {
        this.audio.bossCharge();
        this.floatTextAtView('⚠ 锁定激光充能 — 横向移动离开红线!', '#ff5d7a');
      } else {
        this.audio.orbitalWarn();
        this.floatTextAtView('⚠ 轨道轰炸来袭 — 立即离开红圈!', '#ff5d7a');
      }
    };

    this.enemies.onWaveModifier = (mod) => {
      this.hud.setModifier(mod);
      if (mod) {
        this.floatTextAtView(`修饰符：${mod.name}（${mod.desc}）`, '#ff8d7a');
      }
    };

    this.enemies.onWaveStart = (wave) => {
      if (wave % 5 === 0) {
        this.audio.bossSpawn();
        this.hud.waveBanner('BOSS 来袭');
        // M5:三阶段高潮战预告
        this.floatTextAtView('三阶段泰坦 — 血量越低,攻击越凶狠', '#b46bff');
      } else {
        this.audio.waveStart();
        this.hud.waveBanner(`第 ${wave} 波来袭`);
      }
      const unlocked = WEAPON_DEFS.find((d) => d.unlockWave === wave);
      if (unlocked) {
        this.floatTextAtView(`商店解锁:${unlocked.name}`, '#ffd166');
      }
      // M3:每波重建战场互动道具(能量桶必刷,补给舱第 2 波起非 Boss 波出现)
      this.fieldProps.resetForWave(wave, () => this.enemies.nextRandom());
      // 先清掉残留任务条;本波若触发任务,onMissionStart 会重新显示
      this.hud.setMission(null);
    };

    // M3:任务事件 — 开始播报 + 一次性奖励结算
    this.enemies.onMissionStart = (type) => {
      const meta = MISSION_META[type];
      this.hud.setMission({ name: meta.name, desc: meta.desc, color: meta.css });
      this.audio.missionStart();
      this.floatTextAtView(`任务:${meta.name} — ${meta.desc}`, meta.css);
    };

    this.enemies.onMissionEnd = (type, success, reason) => {
      this.hud.setMission(null);
      const meta = MISSION_META[type];
      if (success) {
        const w = this.enemies.wave;
        let reward = 0;
        let grantBuff = false;
        if (type === 'bounty') reward = 250 + w * 50;
        else if (type === 'domination') reward = 300 + w * 60;
        else {
          reward = 350 + w * 70;
          grantBuff = true;
        }
        this.score += reward;
        this.credits += reward;
        this.audio.missionSuccess();
        this.hud.waveBanner(`任务完成:${meta.name} +${reward}`);
        this.floatTextAtView(`任务奖励 +${reward} 积分`, meta.css);
        if (grantBuff) this.grantRandomBuff();
      } else {
        this.audio.missionFail();
        this.hud.waveBanner(`任务失败:${reason}`);
      }
    };

    this.enemies.onIntermission = (secondsLeft) => {
      if (this.state !== 'playing' && this.state !== 'menu') {
        return;
      }
      this.intermissionText =
        secondsLeft > 0 ? `下一波敌人 ${secondsLeft} 秒后到达` : null;
    };

    this.enemies.onPickup = (kind, value, pos) => {
      if (kind === 'health') {
        this.player.heal(value);
        this.audio.pickup();
        this.floatText.add(pos, `+${value} 生命`, '#6dff5e', 0.9);
      } else {
        this.credits += value;
        this.audio.creditPickup();
        this.floatText.add(pos, `+${value} 积分`, '#ffd166', 0.9);
      }
    };

    this.enemies.onExplosion = (strength) => {
      this.audio.explosion();
      this.player.addShake();
      if (strength > 0.5) this.hud.damageFlash();
    };
  }

  // ---------------- 输入 ----------------

  private onKeyDown = (e: KeyboardEvent): void => {
    this.keys.add(e.code);

    // 隐藏作弊面板入口:↑↑↓↓←→←→BA(输入昵称时不触发)
    const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
    if (activeTag !== 'INPUT') this.handleKonami(e.code);

    if (e.code === 'Escape' && this.state === 'debug') {
      this.closeDebug();
      return;
    }

    if (e.code === 'Space') {
      e.preventDefault();
      if (this.state === 'playing' && this.player.jump()) {
        this.audio.jump();
      }
      return;
    }

    if (e.code === 'KeyR' && this.state === 'playing') {
      this.weapon.startReload();
    }

    if (e.code === 'KeyB') {
      // 作弊码序列以 ...BA 结尾,输入进行中不触发商店
      if (this.konamiIdx > 0) return;
      if (this.state === 'playing') this.openShop();
      else if (this.state === 'shop') this.closeShop();
    }

    if (e.code === 'KeyM' && !e.repeat) this.toggleMusic();

    if (e.code === 'Digit1') this.useItem('medkit');
    else if (e.code === 'Digit2') this.useItem('shield');
    else if (e.code === 'Digit3') this.useItem('overload');

    // 双击方向键触发闪避冲刺
    if (MOVE_KEYS.includes(e.code) && !e.repeat && this.state === 'playing') {
      const now = performance.now();
      if (
        this.lastTapCode === e.code &&
        now - this.lastTapTime < DASH.doubleTapMs
      ) {
        const dir = this.currentWishDir();
        if (this.player.tryDash(dir.x, dir.z)) {
          this.onDashStarted(dir);
        }
        this.lastTapCode = '';
      } else {
        this.lastTapCode = e.code;
        this.lastTapTime = now;
      }
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private handleKonami(code: string): void {
    const seq = Game.KONAMI;
    if (code === seq[this.konamiIdx]) {
      this.konamiIdx++;
      if (this.konamiIdx === seq.length) {
        this.konamiIdx = 0;
        if (this.state === 'debug') this.closeDebug();
        else this.openDebug();
      }
    } else {
      this.konamiIdx = code === seq[0] ? 1 : 0;
    }
  }

  private onBlur = (): void => {
    this.keys.clear();
    this.firing = false;
  };

  /** 键盘 + 虚拟摇杆合并后的移动输入。 */
  private moveInput(): { forward: number; strafe: number; sprint: boolean } {
    const keyForward =
      (this.keys.has('KeyW') ? 1 : 0) - (this.keys.has('KeyS') ? 1 : 0);
    const keyStrafe =
      (this.keys.has('KeyD') ? 1 : 0) - (this.keys.has('KeyA') ? 1 : 0);
    const clamp = (v: number): number => Math.max(-1, Math.min(1, v));
    return {
      forward: clamp(keyForward + this.touchMove.y),
      strafe: clamp(keyStrafe + this.touchMove.x),
      sprint:
        this.keys.has('ShiftLeft') ||
        this.keys.has('ShiftRight') ||
        this.touchMove.sprint,
    };
  }

  /** 当前移动输入对应的世界方向(与 Player 移动公式一致)。 */
  private currentWishDir(): { x: number; z: number } {
    const { forward: forwardInput, strafe: strafeInput } = this.moveInput();
    const sin = Math.sin(this.player.yaw);
    const cos = Math.cos(this.player.yaw);
    let x = -sin * forwardInput + cos * strafeInput;
    let z = -cos * forwardInput - sin * strafeInput;
    const len = Math.hypot(x, z);
    if (len < 0.001) {
      // 无方向键按下时向面朝方向冲刺
      x = -sin;
      z = -cos;
    }
    return { x, z };
  }

  private onMouseMove = (e: MouseEvent): void => {
    if (this.state !== 'playing') return;
    if (document.pointerLockElement !== this.renderer.domElement) return;
    this.player.look(e.movementX, e.movementY, this.sensitivity, MAX_PITCH);
  };

  private onMouseDown = (e: MouseEvent): void => {
    if (this.state !== 'playing') return;
    if (document.pointerLockElement !== this.renderer.domElement) return;
    if (e.button === 0) this.firing = true;
  };

  private onMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) this.firing = false;
  };

  private onPointerLockChange = (): void => {
    const locked = document.pointerLockElement === this.renderer.domElement;
    if (locked) {
      this.hud.lockHint(null);
      this.applyLockSuccess();
    } else if (this.state === 'playing') {
      this.pause();
    }
  };

  private onPointerLockError = (): void => {
    this.hud.lockHint('指针锁定失败(刚按 Esc 时需稍等一秒再点),请重试');
  };

  private onResize = (): void => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.composer?.setSize(window.innerWidth, window.innerHeight);
  };

  private onContextMenu = (e: Event): void => {
    e.preventDefault();
  };

  private addListeners(): void {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    document.addEventListener('pointerlockchange', this.onPointerLockChange);
    document.addEventListener('pointerlockerror', this.onPointerLockError);
    this.renderer.domElement.addEventListener(
      'contextmenu',
      this.onContextMenu
    );
  }

  private removeListeners(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('mouseup', this.onMouseUp);
    document.removeEventListener('pointerlockchange', this.onPointerLockChange);
    document.removeEventListener('pointerlockerror', this.onPointerLockError);
    this.renderer.domElement.removeEventListener(
      'contextmenu',
      this.onContextMenu
    );
  }

  // ---------------- 主循环 ----------------

  private tick = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.tick);
    const dt = Math.min(this.clock.getDelta(), MAX_DELTA);

    if (this.state === 'playing') {
      this.updatePlaying(dt);
    } else {
      // M1:主菜单/结算界面的缓慢环绕运镜,展示星空战场
      if (
        this.state === 'menu' ||
        this.state === 'board' ||
        this.state === 'dead'
      ) {
        this.menuTime += dt;
        const t = this.menuTime * 0.07;
        this.camera.position.set(
          Math.sin(t) * 15,
          3.2 + Math.sin(t * 0.6) * 0.7,
          Math.cos(t) * 15
        );
        this.camera.lookAt(0, 1.6, 0);
      }
    }

    // M1:枪身只在战斗相关状态下可见
    this.weapon.gun.visible =
      this.state === 'playing' ||
      this.state === 'paused' ||
      this.state === 'shop';

    if (this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  };

  private updatePlaying(dt: number): void {
    const { forward: forwardInput, strafe: strafeInput, sprint } =
      this.moveInput();

    const result = this.player.update(
      dt,
      forwardInput,
      strafeInput,
      sprint,
      this.arena.obstacles
    );
    if (result.landed) this.audio.land();

    // 连杀计时
    if (this.streak > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.streak = 0;
        this.hud.setCombo(null, 1);
      }
    }

    // M1:冲刺冷却完毕提示音
    const dashFrac = this.player.dashCooldownFrac;
    if (this.prevDashFrac > 0 && dashFrac <= 0) this.audio.dashReady();
    this.prevDashFrac = dashFrac;

    this.shieldTime = Math.max(0, this.shieldTime - dt);
    this.overloadTime = Math.max(0, this.overloadTime - dt);
    this.weapon.infiniteAmmo = this.shieldTime > 0;

    // M4:相位爆发窗口衰减 + 弹道染色
    if (this.phaseTime > 0) {
      this.phaseTime = Math.max(0, this.phaseTime - dt);
      if (this.phaseTime <= 0) this.phaseShots = 0;
    }
    this.weapon.phaseTint = this.phaseShots > 0 && this.phaseTime > 0;

    // A4:音乐强度随波次/敌人数量/连杀/BOSS 提升
    let musicLevel = 0;
    if (this.enemies.wave >= 1) musicLevel = 1;
    if (this.enemies.wave >= 4 || this.enemies.remaining >= 8) musicLevel = 2;
    if (this.enemies.boss || this.streak >= 8) musicLevel = 3;
    this.audio.updateMusic(musicLevel);

    const p = this.player;
    this.camera.position.set(
      p.position.x,
      p.position.y + p.bobOffset,
      p.position.z
    );
    this.camera.rotation.set(
      p.pitch + this.weapon.recoilPitch + p.shakePitch,
      p.yaw + this.weapon.recoilYaw + p.shakeYaw,
      0
    );

    // 冲刺/冲刺闪避的 FOV 冲击感
    const targetFov = p.isDashing
      ? BASE_FOV + 17
      : sprint && result.moving
        ? BASE_FOV + 5
        : BASE_FOV;
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 9);
      this.camera.updateProjectionMatrix();
    }

    if (this.firing) {
      this.shoot(result.moving);
    }

    this.weapon.update(dt, result.moving, p.bobPhase);
    this.enemies.update(dt, p.position, this.arena);

    // M4:燃烧持续伤害(每 0.5 秒一跳,敌人已死亡则移除)
    if (this.burns.size > 0) {
      this.burnTickTimer -= dt;
      const doTick = this.burnTickTimer <= 0;
      if (doTick) this.burnTickTimer = 0.5;
      const burnDmg = this.weapon.def.damage * 0.06;
      for (const [e, t] of this.burns) {
        const left = t - dt;
        if (e.hp <= 0 || left <= 0) {
          this.burns.delete(e);
          continue;
        }
        this.burns.set(e, left);
        if (doTick) {
          this.enemies.applyDamage(e, burnDmg);
          if (Math.random() < 0.35) {
            this.effects.addSparks(this.enemyChest(e), 0xff8c42, 2);
          }
        }
      }
    }
    // M2:环境机制推进(玩家脚底位置)
    this.hazardWarnTime = Math.max(0, this.hazardWarnTime - dt);
    this.hazardTickTime = Math.max(0, this.hazardTickTime - dt);
    this.hazards.tick(dt, p.position);
    // M3:战场互动道具推进(补给舱拾取判定)
    this.fieldProps.update(dt, p.position);
    this.effects.update(dt);
    this.floatText.update(dt);

    this.hud.update({
      hp: p.hp,
      maxHp: p.maxHp,
      ammo: this.weapon.ammo,
      magSize: this.weapon.def.magSize,
      score: this.score,
      credits: this.credits,
      wave: this.enemies.wave,
      enemiesLeft: this.enemies.remaining,
      // M4:武器已进化时在名称后标注进化形态
      weaponName: this.weapon.evolved && this.weapon.def.evolve
        ? `${this.weapon.def.name} · ${this.weapon.def.evolve.name}`
        : this.weapon.def.name,
      reloading: this.weapon.reloading,
      intermission: this.intermissionText,
      items: this.items,
      shieldActive: this.shieldTime > 0,
      overloadActive: this.overloadTime > 0,
      infiniteAmmo: this.shieldTime > 0,
      dashFrac,
      comboFrac:
        this.streak >= 2 ? Math.max(0, this.comboTimer / this.comboWindow) : 0,
    });

    // M4:构筑状态显示(有模块后才出现;Hud 内部做差异渲染)
    const totalModules = Object.values(this.buffs).reduce(
      (s, n) => s + n,
      0
    );
    let weaponLine: string | null = null;
    const evoDef = getWeaponDef(this.equippedId);
    if (evoDef?.evolve) {
      const lv = this.weaponLevels[this.equippedId] ?? 0;
      weaponLine =
        lv >= evoDef.evolve.level
          ? `武器:${evoDef.name} 已进化 · ${evoDef.evolve.name} ✓`
          : `武器:${evoDef.name} Lv${lv}/${evoDef.evolve.level} → ${evoDef.evolve.name}`;
    }
    this.hud.setBuild(
      totalModules > 0
        ? {
            counts: schoolTotals(this.buffs),
            active: [...this.synergies],
            weaponLine,
          }
        : null
    );

    const boss = this.enemies.boss;
    this.hud.setBoss(
      boss ? boss.hp : null,
      boss ? boss.maxHp : 1,
      boss ? boss.bossPhase : 1
    );

    // M3:任务指示条 — 进度/副文本/朝目标的相对方向箭头
    const snap = this.enemies.missionSnapshot;
    let missionBlip: { x: number; z: number; color: string } | null = null;
    if (snap) {
      let arrowAngle: number | null = null;
      if (snap.target) {
        const dx = snap.target.x - p.position.x;
        const dz = snap.target.z - p.position.z;
        const sin = Math.sin(p.yaw);
        const cos = Math.cos(p.yaw);
        const fwdComp = -sin * dx - cos * dz;
        const rightComp = cos * dx - sin * dz;
        arrowAngle = Math.atan2(rightComp, fwdComp);
        missionBlip = { x: snap.target.x, z: snap.target.z, color: snap.color };
      }
      this.hud.updateMission(snap.frac, snap.sub, arrowAngle);
    }

    this.hud.drawRadar(
      p.position.x,
      p.position.z,
      p.yaw,
      this.enemies.radarBlips,
      this.enemies.dropPositions,
      missionBlip
    );
  }

  private shoot(moving: boolean): void {
    const hits = this.weapon.tryShoot(
      this.camera,
      // M3:能量桶/补给舱也纳入射线检测
      [...this.enemies.enemyRoots(), ...this.fieldProps.roots],
      moving
    );
    if (!hits) return;

    const damage =
      this.weapon.def.damage *
      (1 + this.upgrades.damage * 0.1) *
      (1 + 0.12 * (this.buffs.damage ?? 0)) *
      (this.overloadTime > 0 ? 2 : 1);

    let critChance = 0.15 * (this.buffs.crit ?? 0);
    let critMul = 2;
    // M4 相位猎手:爆发窗口内暴击率大幅提升且暴击 ×3
    const phaseBurst = this.phaseShots > 0 && this.phaseTime > 0;
    if (phaseBurst) {
      critChance = Math.min(1, critChance + 0.5);
      critMul = 3;
    }

    const special = this.weapon.lastShotSpecial;
    let enemyHits = 0;
    let lastHitPoint: THREE.Vector3 | null = null;
    let chained = false;

    // M1:准星标记分级 — 击杀 > 爆头/暴击 > 普通命中
    let marker: 'hit' | 'crit' | 'kill' = 'hit';
    let headshot = false;

    for (const hit of hits) {
      // M3:命中场景道具 — 能量桶累计伤害,打爆触发爆炸
      if (hit.prop) {
        this.audio.enemyHit();
        this.fieldProps.damage(hit.prop, damage);
        continue;
      }
      if (!hit.enemy) continue;
      const crit = hit.head || (critChance > 0 && Math.random() < critChance);
      const dmg = damage * hit.damageMul * (crit ? critMul : 1);
      if (crit) {
        marker = 'crit';
        headshot = hit.head;
      }
      this.audio.enemyHit();
      this.floatText.add(
        new THREE.Vector3(hit.point.x, hit.point.y + 0.35, hit.point.z),
        crit ? `暴击 ${Math.round(dmg)}` : String(Math.round(dmg)),
        crit ? '#ffd166' : '#ffffff',
        0.7
      );
      if (this.enemies.applyDamage(hit.enemy, dmg)) marker = 'kill';
      enemyHits++;
      lastHitPoint = hit.point;

      // M4:surge 特殊弹必触发连锁;雷暴协同 25% 几率;每发最多一次
      if (!chained) {
        if (special === 'surge') {
          chained = true;
          this.chainLightning(hit.enemy, damage);
        } else if (this.synergies.has('chain') && Math.random() < 0.25) {
          chained = true;
          this.chainLightning(hit.enemy, damage);
        }
      }
    }

    // M4:相位爆发按命中的开火消耗弹数
    if (phaseBurst && enemyHits > 0) {
      this.phaseShots--;
      if (this.phaseShots <= 0) this.phaseTime = 0;
    }

    // M4:霰弹枪熔毁弹 — 命中即爆燃
    if (special === 'meltdown' && lastHitPoint) {
      this.meltdownBlast(lastHitPoint);
    } else if (
      this.synergies.has('meltdown') &&
      enemyHits > 0 &&
      special !== 'meltdown'
    ) {
      // M4:熔毁协同 — 命中蓄能,满 6 层在命中点引爆
      this.meltCharge += enemyHits;
      if (this.meltCharge >= 6 && lastHitPoint) {
        this.meltCharge = 0;
        this.meltdownBlast(lastHitPoint);
      }
    }

    if (marker !== 'hit' || hits.some((h) => h.enemy)) {
      this.hud.hitMarker(marker);
      // M1:爆头附加清脆提示音
      if (headshot && marker !== 'kill') this.audio.headshotPing();
    }
  }

  // ---------------- 清理 ----------------

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.removeListeners();
    this.effects.reset();
    this.floatText.reset();
    this.enemies.dispose();
    this.weapon.dispose();
    this.audio.dispose();
    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) {
        for (const m of mat) m.dispose();
      } else if (mat) {
        mat.dispose();
      }
    });
    this.composer?.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}