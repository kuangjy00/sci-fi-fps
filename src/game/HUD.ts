import {
  WEAPON_DEFS,
  WEAPON_UPGRADE,
  ITEM_DEFS,
  ITEM_MAX_STACK,
  ItemId,
} from './Weapons';
import { EnemyKind, ELITE_AFFIX_META } from './Enemy';
import {
  WaveModifier,
  SchoolId,
  SCHOOL_META,
  SYNERGY_DEFS,
} from './Buffs';
import { RadarBlip, DropPos } from './EnemyManager';
import { RADAR_RANGE } from './constants';
import {
  fetchTop,
  getPlayerName,
  setPlayerName,
  sanitizeName,
  ScoreEntry,
} from '../leaderboard';

export type OverlayName =
  | 'start'
  | 'pause'
  | 'dead'
  | 'shop'
  | 'board'
  | 'debug'
  | 'none';
export type ShopTab = 'weapons' | 'upgrades' | 'items';

export interface HudData {
  hp: number;
  maxHp: number;
  ammo: number;
  magSize: number;
  score: number;
  credits: number;
  wave: number;
  enemiesLeft: number;
  weaponName: string;
  reloading: boolean;
  intermission: string | null;
  items: Record<ItemId, number>;
  shieldActive: boolean;
  overloadActive: boolean;
  infiniteAmmo: boolean;
  /** M1:冲刺冷却剩余比例(0=就绪)。 */
  dashFrac: number;
  /** M1:连杀窗口剩余比例(无连杀时为 0)。 */
  comboFrac: number;
}

export type HitMarkerKind = 'hit' | 'crit' | 'kill';

/** M4:构筑状态视图数据(由 Game 每帧提供,Hud 做差异渲染)。 */
export interface BuildView {
  counts: Record<SchoolId, number>;
  /** 已激活协同 id 列表。 */
  active: string[];
  /** 当前武器进化进度文案(null=该武器无进化节点)。 */
  weaponLine: string | null;
}

export interface ShopUpgradeView {
  id: string;
  name: string;
  desc: string;
  level: number;
  maxLevel: number;
  cost: number | null; // null = 已满级
}

export interface ShopData {
  credits: number;
  owned: Set<string>;
  equippedId: string;
  upgrades: ShopUpgradeView[];
  weaponLevels: Record<string, number>;
  items: Record<ItemId, number>;
  wave: number;
}

export interface HudCallbacks {
  onStart: () => void;
  onDailyStart: () => void;
  onRestart: () => void;
  onResume: () => void;
  onShopClose: () => void;
  onBuy: (id: string) => void;
  onEquip: (id: string) => void;
  onUpgrade: (id: string) => void;
  onWeaponUpgrade: (id: string) => void;
  onBuyItem: (id: ItemId) => void;
  onUseItem: (id: ItemId) => void;
  onSensitivity: (displayValue: number) => void;
  onShopTab: () => void;
  onShowBoard: () => void;
  onHideBoard: () => void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const RADAR_COLORS: Record<EnemyKind, string> = {
  grunt: '#ff5d5d',
  scout: '#ffd166',
  tank: '#ff8c42',
  kamikaze: '#6dff5e',
  boss: '#b46bff',
  sentinel: '#7df3ff',
  splitter: '#4ecdc4',
};

export class Hud {
  private hudRoot = document.getElementById('hud') as HTMLElement;
  private healthBar = document.getElementById('health-bar') as HTMLElement;
  private healthText = document.getElementById('health-text') as HTMLElement;
  private ammoEl = document.getElementById('ammo') as HTMLElement;
  private ammoSep = document.getElementById('ammo-sep') as HTMLElement;
  private reloadHint = document.getElementById('reload-hint') as HTMLElement;
  private scoreEl = document.getElementById('score') as HTMLElement;
  private creditsEl = document.getElementById('credits') as HTMLElement;
  private weaponNameEl = document.getElementById('weapon-name') as HTMLElement;
  private waveEl = document.getElementById('wave') as HTMLElement;
  private enemiesLeftEl = document.getElementById(
    'enemies-left'
  ) as HTMLElement;
  private bannerEl = document.getElementById('wave-banner') as HTMLElement;
  private intermissionEl = document.getElementById(
    'intermission'
  ) as HTMLElement;
  private damageFlashEl = document.getElementById(
    'damage-flash'
  ) as HTMLElement;
  private hitmarkerEl = document.getElementById('hitmarker') as HTMLElement;
  private comboEl = document.getElementById('combo') as HTMLElement;
  private comboBarEl = document.getElementById('combo-bar') as HTMLElement;
  private comboBarFillEl = document.getElementById(
    'combo-bar-fill'
  ) as HTMLElement;
  private comboCalloutEl = document.getElementById(
    'combo-callout'
  ) as HTMLElement;
  private dashFillEl = document.getElementById('dash-fill') as HTMLElement;
  private dashMeterEl = document.getElementById('dash-meter') as HTMLElement;
  private tcDashEl = document.getElementById('tc-dash') as HTMLElement;
  private bossBarEl = document.getElementById('boss-bar') as HTMLElement;
  private bossFillEl = document.getElementById('boss-fill') as HTMLElement;
  private bossLabelEl = document.querySelector(
    '#boss-bar .boss-label'
  ) as HTMLElement;
  private bossLabelCache = -1;

  // M3:任务事件指示条
  private missionHudEl = document.getElementById('mission-hud') as HTMLElement;
  private missionNameEl = document.getElementById('mission-name') as HTMLElement;
  private missionSubEl = document.getElementById('mission-sub') as HTMLElement;
  private missionArrowEl = document.getElementById('mission-arrow') as HTMLElement;
  private missionFillEl = document.getElementById('mission-fill') as HTMLElement;

  private radarCtx = (document.getElementById('radar') as HTMLCanvasElement).getContext('2d')!;

  private overlays: Record<
    'start' | 'pause' | 'dead' | 'shop' | 'board' | 'debug',
    HTMLElement
  > = {
    start: document.getElementById('overlay-start') as HTMLElement,
    pause: document.getElementById('overlay-pause') as HTMLElement,
    dead: document.getElementById('overlay-dead') as HTMLElement,
    shop: document.getElementById('overlay-shop') as HTMLElement,
    board: document.getElementById('overlay-board') as HTMLElement,
    debug: document.getElementById('overlay-debug') as HTMLElement,
  };

  private modPill = document.getElementById('mod-pill') as HTMLElement;
  // M4:构筑状态显示
  private buildChipEl = document.getElementById('build-chip') as HTMLElement;
  private buildSummaryEl = document.getElementById('build-summary') as HTMLElement;
  private buildExpandEl = document.getElementById('build-expand') as HTMLElement;
  private buildCache = '';
  private debugMessageEl = document.getElementById(
    'debug-message'
  ) as HTMLElement;
  private dbgGodBtn = document.getElementById('dbg-god') as HTMLElement;

  private boardList = document.getElementById('board-list') as HTMLElement;
  private itemNameInput = document.getElementById(
    'player-name'
  ) as HTMLInputElement;
  private itemSlots: HTMLElement[] = Array.from(
    document.querySelectorAll('.item-slot')
  );

  private finalStats = document.getElementById('final-stats') as HTMLElement;
  private lockHintEl = document.getElementById('lock-hint') as HTMLElement;

  private shopCredits = document.getElementById('shop-credits') as HTMLElement;
  private shopGrid = document.getElementById('shop-grid') as HTMLElement;
  private shopMessageEl = document.getElementById(
    'shop-message'
  ) as HTMLElement;
  private tabWeapons = document.getElementById('tab-weapons') as HTMLElement;
  private tabUpgrades = document.getElementById('tab-upgrades') as HTMLElement;

  private sensStart = document.getElementById('sens-start') as HTMLInputElement;
  private sensPause = document.getElementById('sens-pause') as HTMLInputElement;
  private sensStartVal = document.getElementById(
    'sens-start-val'
  ) as HTMLElement;
  private sensPauseVal = document.getElementById(
    'sens-pause-val'
  ) as HTMLElement;

  private bannerTimeout = 0;
  private hintTimeout = 0;
  private shopMsgTimeout = 0;
  private shopTab: ShopTab = 'weapons';
  private shopData: ShopData | null = null;

  constructor(callbacks: HudCallbacks) {
    this.initBuildChip();
    (document.getElementById('btn-start') as HTMLElement).addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        callbacks.onStart();
      }
    );
    (document.getElementById('btn-daily') as HTMLElement).addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        callbacks.onDailyStart();
      }
    );
    (document.getElementById('btn-restart') as HTMLElement).addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        callbacks.onRestart();
      }
    );
    (document.getElementById('btn-resume') as HTMLElement).addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        callbacks.onResume();
      }
    );
    (document.getElementById('btn-shop-close') as HTMLElement).addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        callbacks.onShopClose();
      }
    );
    for (const id of ['btn-board', 'btn-board-dead']) {
      (document.getElementById(id) as HTMLElement).addEventListener('click', (e) => {
        e.stopPropagation();
        callbacks.onShowBoard();
      });
    }
    (document.getElementById('btn-board-back') as HTMLElement).addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        callbacks.onHideBoard();
      }
    );

    // 道具栏点击使用
    for (const slot of this.itemSlots) {
      const id = slot.dataset.item as ItemId;
      slot.addEventListener('click', () => callbacks.onUseItem(id));
    }

    // 昵称输入
    this.itemNameInput.value = getPlayerName();
    this.itemNameInput.addEventListener('change', () => {
      const name = sanitizeName(this.itemNameInput.value);
      this.itemNameInput.value = name;
      setPlayerName(name);
    });

    // 暂停界面点击任意位置继续(滑块区域除外)
    this.overlays.pause.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('.sens-row')) return;
      callbacks.onResume();
    });

    // 商店页签
    const tabItems = document.getElementById('tab-items') as HTMLElement;
    this.tabWeapons.addEventListener('click', () => {
      this.shopTab = 'weapons';
      callbacks.onShopTab();
      this.renderCurrentTab();
    });
    this.tabUpgrades.addEventListener('click', () => {
      this.shopTab = 'upgrades';
      callbacks.onShopTab();
      this.renderCurrentTab();
    });
    tabItems.addEventListener('click', () => {
      this.shopTab = 'items';
      callbacks.onShopTab();
      this.renderCurrentTab();
    });

    // 商店按钮事件委托
    this.shopGrid.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest(
        'button[data-action]'
      ) as HTMLButtonElement | null;
      if (!btn || btn.disabled) return;
      const id = btn.dataset.id;
      if (!id) return;
      if (btn.dataset.action === 'buy') callbacks.onBuy(id);
      else if (btn.dataset.action === 'equip') callbacks.onEquip(id);
      else if (btn.dataset.action === 'upgrade') callbacks.onUpgrade(id);
      else if (btn.dataset.action === 'weapon-upgrade')
        callbacks.onWeaponUpgrade(id);
      else if (btn.dataset.action === 'buy-item')
        callbacks.onBuyItem(id as ItemId);
    });

    const sensHandler = (slider: HTMLInputElement): void => {
      callbacks.onSensitivity(Number(slider.value));
    };
    this.sensStart.addEventListener('input', () => sensHandler(this.sensStart));
    this.sensPause.addEventListener('input', () => sensHandler(this.sensPause));
  }

  /** M4:点击构筑徽章展开/收起详情(不遮挡准星,触屏同样可点)。 */
  private initBuildChip(): void {
    this.buildChipEl.addEventListener('click', () => {
      this.buildExpandEl.classList.toggle('hidden');
    });
  }

  /** M4:更新构筑状态(内容变化时才重绘 DOM)。 */
  setBuild(view: BuildView | null): void {
    if (view === null) {
      this.buildCache = '';
      this.buildChipEl.classList.add('hidden');
      this.buildExpandEl.classList.add('hidden');
      return;
    }
    const key = JSON.stringify(view);
    if (key === this.buildCache) return;
    this.buildCache = key;
    this.buildChipEl.classList.remove('hidden');

    const schools: SchoolId[] = ['volt', 'melt', 'phase'];
    this.buildSummaryEl.innerHTML = schools
      .map((s) => {
        const meta = SCHOOL_META[s];
        const active = SYNERGY_DEFS.some(
          (d) => d.school === s && view.active.includes(d.id)
        );
        return `<span class="bs-school${active ? ' active' : ''}" style="color:${
          active ? meta.color : ''
        }">${meta.icon}${view.counts[s]}</span>`;
      })
      .join('');

    this.buildExpandEl.innerHTML =
      SYNERGY_DEFS.map((d) => {
        const meta = SCHOOL_META[d.school];
        const count = view.counts[d.school];
        const active = view.active.includes(d.id);
        const pct = Math.min(100, Math.round((count / d.threshold) * 100));
        return `<div class="build-row${active ? ' active' : ''}">
          <span class="build-row-head" style="color:${meta.color}">${d.icon} ${d.name}${
            active ? ' ✓' : ` ${count}/${d.threshold}`
          }</span>
          <span class="build-row-desc">${d.desc}</span>
          ${
            active
              ? ''
              : `<span class="build-track"><span class="build-fill" style="width:${pct}%;background:${meta.color}"></span></span>`
          }
        </div>`;
      }).join('') +
      (view.weaponLine
        ? `<div class="build-weapon">${view.weaponLine}</div>`
        : '');
  }

  setModifier(mod: WaveModifier | null): void {
    this.modPill.classList.toggle('hidden', mod === null);
    if (mod) {
      this.modPill.textContent = `修饰符 · ${mod.name}`;
      this.modPill.title = mod.desc;
    }
  }

  setOverlay(name: OverlayName): void {
    for (const key of Object.keys(this.overlays) as (keyof typeof this.overlays)[]) {
      this.overlays[key].classList.toggle('hidden', key !== name);
    }
  }

  setShowHud(visible: boolean): void {
    this.hudRoot.classList.toggle('hidden', !visible);
  }

  update(d: HudData): void {
    const hpPct = Math.max(0, (d.hp / d.maxHp) * 100);
    this.healthBar.style.width = `${hpPct}%`;
    this.healthBar.classList.toggle('low', hpPct <= 35);
    this.healthText.textContent = String(Math.ceil(d.hp));

    this.ammoEl.textContent = d.infiniteAmmo ? '∞' : String(d.ammo);
    this.ammoEl.classList.toggle('low', !d.infiniteAmmo && d.ammo <= 5);
    this.ammoSep.textContent = `/ ${d.magSize}`;
    this.reloadHint.classList.toggle('hidden', !d.reloading);

    this.scoreEl.textContent = String(d.score);
    this.creditsEl.textContent = String(d.credits);
    this.weaponNameEl.textContent = d.weaponName;
    this.waveEl.textContent = String(d.wave);
    this.enemiesLeftEl.textContent = String(d.enemiesLeft);

    this.intermissionEl.textContent = d.intermission ?? '';

    // M1:冲刺冷却 + 连杀窗口倒计时
    this.setDash(d.dashFrac);
    if (d.comboFrac > 0) {
      this.comboBarFillEl.style.width = `${Math.round(d.comboFrac * 100)}%`;
    }

    for (const slot of this.itemSlots) {
      const id = slot.dataset.item as ItemId;
      const count = d.items[id] ?? 0;
      const countEl = slot.querySelector('.item-count') as HTMLElement;
      countEl.textContent = String(count);
      slot.classList.toggle('empty', count <= 0);
      if (id === 'shield') slot.classList.toggle('active', d.shieldActive);
      if (id === 'overload') slot.classList.toggle('active', d.overloadActive);
    }
  }

  waveBanner(text: string): void {
    this.bannerEl.textContent = text;
    this.bannerEl.classList.add('show');
    window.clearTimeout(this.bannerTimeout);
    this.bannerTimeout = window.setTimeout(() => {
      this.bannerEl.classList.remove('show');
    }, 2200);
  }

  damageFlash(): void {
    this.damageFlashEl.classList.remove('on');
    void this.damageFlashEl.offsetWidth;
    this.damageFlashEl.classList.add('on');
  }

  /** M1:准星命中标记分级 — 普通命中/爆头/击杀。 */
  hitMarker(kind: HitMarkerKind = 'hit'): void {
    this.hitmarkerEl.classList.remove('on', 'crit', 'kill');
    void this.hitmarkerEl.offsetWidth;
    if (kind === 'crit') this.hitmarkerEl.classList.add('crit');
    if (kind === 'kill') this.hitmarkerEl.classList.add('kill');
    this.hitmarkerEl.classList.add('on');
  }

  private comboCalloutTimeout = 0;

  /** M1:连杀档位大字播报(双杀/三连杀/五连杀…)。 */
  comboCallout(label: string, streak: number): void {
    this.comboCalloutEl.textContent = `${label} ×${streak}`;
    this.comboCalloutEl.classList.remove('show');
    void this.comboCalloutEl.offsetWidth;
    this.comboCalloutEl.classList.add('show');
    window.clearTimeout(this.comboCalloutTimeout);
    this.comboCalloutTimeout = window.setTimeout(() => {
      this.comboCalloutEl.classList.remove('show');
    }, 1300);
  }

  /** M1:冲刺冷却指示 — 桌面进度条 + 触屏按钮环形冷却。 */
  setDash(frac: number): void {
    this.dashFillEl.style.width = `${Math.round((1 - frac) * 100)}%`;
    this.dashMeterEl.classList.toggle('charging', frac > 0);
    this.tcDashEl.style.background =
      frac > 0
        ? `conic-gradient(rgba(111, 247, 210, .38) ${Math.round(
            (1 - frac) * 360
          )}deg, rgba(8, 16, 26, .55) 0deg)`
        : '';
  }

  setCombo(streak: number | null, mult: number): void {
    if (streak === null || streak < 2) {
      this.comboEl.classList.add('hidden');
      this.comboBarEl.classList.add('hidden');
      return;
    }
    this.comboEl.classList.remove('hidden');
    this.comboBarEl.classList.remove('hidden');
    this.comboEl.textContent = `连杀 ×${streak} · 积分 ×${mult.toFixed(1)}`;
  }

  /** M5:BOSS 血条附带阶段标签(1/2/3)。 */
  setBoss(hp: number | null, maxHp: number, phase = 1): void {
    if (hp === null) {
      this.bossBarEl.classList.add('hidden');
      this.bossLabelCache = -1;
      return;
    }
    this.bossBarEl.classList.remove('hidden');
    this.bossFillEl.style.width = `${Math.max(0, (hp / maxHp) * 100)}%`;
    if (this.bossLabelCache !== phase) {
      this.bossLabelCache = phase;
      this.bossLabelEl.textContent =
        phase >= 3 ? 'BOSS · 最终阶段' : phase === 2 ? 'BOSS · 第二阶段' : 'BOSS';
      this.bossLabelEl.style.color = phase >= 3 ? '#ff2244' : '';
    }
  }

  /** M3:显示/隐藏任务指示条(info=null 隐藏)。 */
  setMission(info: { name: string; desc: string; color: string } | null): void {
    if (info === null) {
      this.missionHudEl.classList.add('hidden');
      return;
    }
    this.missionHudEl.classList.remove('hidden');
    this.missionNameEl.textContent = `任务 · ${info.name}`;
    this.missionNameEl.style.color = info.color;
    this.missionArrowEl.style.color = info.color;
    this.missionFillEl.style.background = info.color;
    this.missionHudEl.title = info.desc;
    this.missionSubEl.textContent = '';
  }

  /** M3:每帧更新任务进度/副文本/方向箭头角度(弧度,null=隐藏箭头)。 */
  updateMission(frac: number, sub: string, arrowAngle: number | null): void {
    this.missionFillEl.style.width = `${Math.round(
      Math.max(0, Math.min(1, frac)) * 100
    )}%`;
    this.missionSubEl.textContent = sub;
    if (arrowAngle === null) {
      this.missionArrowEl.style.visibility = 'hidden';
    } else {
      this.missionArrowEl.style.visibility = 'visible';
      // 箭头字形默认朝右,基准减 90° 让 0° 指向屏幕上方(正前方)
      this.missionArrowEl.style.transform = `rotate(${
        (arrowAngle * 180) / Math.PI - 90
      }deg)`;
    }
  }

  drawRadar(
    playerX: number,
    playerZ: number,
    yaw: number,
    blips: RadarBlip[],
    drops: DropPos[],
    missionBlip: { x: number; z: number; color: string } | null = null
  ): void {
    const ctx = this.radarCtx;
    const size = 140;
    const c = size / 2;
    const R = 56;

    ctx.clearRect(0, 0, size, size);

    ctx.beginPath();
    ctx.arc(c, c, R + 10, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(8, 16, 26, 0.75)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(64, 190, 230, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(64, 190, 230, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(c, c, R * 0.5, 0, Math.PI * 2);
    ctx.stroke();

    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    const scale = R / RADAR_RANGE;

    const plot = (wx: number, wz: number, color: string, r: number): void => {
      const dx = wx - playerX;
      const dz = wz - playerZ;
      const fwd = dx * -sin + dz * -cos;
      const rgt = dx * cos + dz * -sin;
      let sx = rgt * scale;
      let sy = -fwd * scale;
      const len = Math.hypot(sx, sy);
      if (len > R) {
        sx = (sx / len) * R;
        sy = (sy / len) * R;
      }
      ctx.beginPath();
      ctx.arc(c + sx, c + sy, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };

    for (const d of drops) plot(d.x, d.z, '#2ee6c8', 2);
    // M3:任务目标标记(菱形大点)
    if (missionBlip) {
      const dx = missionBlip.x - playerX;
      const dz = missionBlip.z - playerZ;
      const fwd = dx * -sin + dz * -cos;
      const rgt = dx * cos + dz * -sin;
      let sx = rgt * scale;
      let sy = -fwd * scale;
      const len = Math.hypot(sx, sy);
      if (len > R) {
        sx = (sx / len) * R;
        sy = (sy / len) * R;
      }
      ctx.save();
      ctx.translate(c + sx, c + sy);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = missionBlip.color;
      ctx.fillRect(-4, -4, 8, 8);
      ctx.restore();
    }
    for (const b of blips) {
      // M5:精英用词缀色大点,普通单位维持类型色
      const color = b.elite
        ? ELITE_AFFIX_META[b.elite].css
        : RADAR_COLORS[b.kind];
      plot(
        b.x,
        b.z,
        color,
        b.kind === 'boss' ? 5 : b.elite || b.kind === 'tank' ? 4 : 3
      );
    }

    // 玩家箭头
    ctx.save();
    ctx.translate(c, c);
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(4.5, 5);
    ctx.lineTo(-4.5, 5);
    ctx.closePath();
    ctx.fillStyle = '#6ff7d2';
    ctx.fill();
    ctx.restore();
  }

  finalScore(score: number, wave: number, dailyInfo?: string): void {
    this.finalStats.innerHTML =
      `最终得分 <b>${score}</b><br>坚持到第 <b>${wave}</b> 波` +
      (dailyInfo ? `<br><span style="color:#ffd166">${dailyInfo}</span>` : '');
  }

  debugMessage(text: string): void {
    window.clearTimeout(this.shopMsgTimeout);
    this.debugMessageEl.textContent = text;
    this.shopMsgTimeout = window.setTimeout(() => {
      this.debugMessageEl.textContent = '';
    }, 2500);
  }

  setDebugGod(on: boolean): void {
    this.dbgGodBtn.textContent = `无敌:${on ? '开' : '关'}`;
  }

  scoreRank(rank: number): void {
    this.finalStats.innerHTML += `<br>成绩已上传 · 排名 <b>#${rank}</b>`;
  }

  loadBoard(): void {
    this.boardList.innerHTML = '<div class="board-tip">读取中…</div>';
    fetchTop().then((entries: ScoreEntry[] | null) => {
      if (entries === null) {
        this.boardList.innerHTML =
          '<div class="board-tip">排行榜暂时无法访问,稍后再试</div>';
        return;
      }
      if (entries.length === 0) {
        this.boardList.innerHTML =
          '<div class="board-tip">暂无记录,快来抢下首榜!</div>';
        return;
      }
      const me = getPlayerName();
      this.boardList.innerHTML = entries
        .map(
          (e, i) => `<div class="board-row${e.name === me ? ' me' : ''}">
            <span class="board-rank r${Math.min(i + 1, 4)}">${i + 1}</span>
            <span class="board-name">${escapeHtml(e.name)}</span>
            <span class="board-wave">第${e.wave}波</span>
            <span class="board-score">${e.score}</span>
          </div>`
        )
        .join('');
    });
  }

  lockHint(text: string | null): void {
    window.clearTimeout(this.hintTimeout);
    if (text === null) {
      this.lockHintEl.classList.add('hidden');
      return;
    }
    this.lockHintEl.textContent = text;
    this.lockHintEl.classList.remove('hidden');
    this.hintTimeout = window.setTimeout(() => {
      this.lockHintEl.classList.add('hidden');
    }, 3000);
  }

  renderShop(data: ShopData): void {
    this.shopData = data;
    this.renderCurrentTab();
  }

  private renderCurrentTab(): void {
    const data = this.shopData;
    if (!data) return;

    const tabItems = document.getElementById('tab-items') as HTMLElement;
    this.tabWeapons.classList.toggle('active', this.shopTab === 'weapons');
    this.tabUpgrades.classList.toggle('active', this.shopTab === 'upgrades');
    tabItems.classList.toggle('active', this.shopTab === 'items');
    this.shopCredits.textContent = String(data.credits);

    if (this.shopTab === 'weapons') {
      this.shopGrid.innerHTML = WEAPON_DEFS.map((def) => {
        const isOwned = data.owned.has(def.id);
        const isEquipped = def.id === data.equippedId;
        const affordable = data.credits >= def.cost;
        const locked = !isOwned && data.wave < def.unlockWave;
        const colorHex = `#${def.color.toString(16).padStart(6, '0')}`;
        const level = data.weaponLevels[def.id] ?? 0;
        const maxed = level >= WEAPON_UPGRADE.maxLevel;
        const upgradeCost = WEAPON_UPGRADE.cost(level);

        let action: string;
        if (isEquipped) {
          action = '<button disabled>已装备</button>';
        } else if (isOwned) {
          action = `<button data-action="equip" data-id="${def.id}">装备</button>`;
        } else if (locked) {
          action = `<button disabled>第 ${def.unlockWave} 波解锁</button>`;
        } else {
          action = `<button data-action="buy" data-id="${def.id}"${
            affordable ? '' : ' disabled'
          }>购买 · ${def.cost}</button>`;
        }

        const upgrade = isOwned
          ? maxed
            ? '<button disabled>强化已满级</button>'
            : `<button data-action="weapon-upgrade" data-id="${def.id}"${
                data.credits >= upgradeCost ? '' : ' disabled'
              }>强化 Lv.${level + 1} · ${upgradeCost}</button>`
          : '';

        // M4:武器进化节点提示(已达成则高亮)
        const evolveLine = def.evolve
          ? `<div class="shop-evolve${
              level >= def.evolve.level ? ' done' : ''
            }">Lv${def.evolve.level} 进化 · ${def.evolve.name}:${
              def.evolve.desc
            }</div>`
          : '';

        return `<div class="shop-card${isEquipped ? ' equipped' : ''}">
          <h3 style="color:${colorHex}">${def.name}${
            isOwned ? ` <span class="wlevel">Lv.${level}</span>` : ''
          }</h3>
          <p class="shop-desc">${def.desc}</p>
          ${evolveLine}
          <ul class="shop-stats">
            <li>伤害 <b>${def.damage}${def.pellets > 1 ? ' ×' + def.pellets : ''}</b></li>
            <li>射速 <b>${(1 / def.fireInterval).toFixed(1)}/秒</b></li>
            <li>弹匣 <b>${def.magSize}</b></li>
            <li>换弹 <b>${def.reloadTime.toFixed(1)}秒</b></li>
          </ul>
          ${
            isOwned
              ? ''
              : `<div class="shop-price">价格 ${def.cost}${
                  locked ? ` · 第 ${def.unlockWave} 波解锁` : ''
                }</div>`
          }
          ${action}
          ${upgrade}
        </div>`;
      }).join('');
    } else if (this.shopTab === 'items') {
      this.shopGrid.innerHTML = ITEM_DEFS.map((def) => {
        const count = data.items[def.id] ?? 0;
        const full = count >= ITEM_MAX_STACK;
        const affordable = data.credits >= def.cost;
        return `<div class="shop-card">
          <h3>${def.icon} ${def.name}</h3>
          <p class="shop-desc">${def.desc}</p>
          <ul class="shop-stats">
            <li>快捷键 <b>${def.hotkey}</b></li>
            <li>携带 <b>${count}/${ITEM_MAX_STACK}</b></li>
          </ul>
          <div class="shop-price">价格 ${def.cost}</div>
          <button data-action="buy-item" data-id="${def.id}"${
            full || !affordable ? ' disabled' : ''
          }>${full ? '已达上限' : '购买'}</button>
        </div>`;
      }).join('');
    } else {
      this.shopGrid.innerHTML = data.upgrades
        .map((u) => {
          const affordable = u.cost !== null && data.credits >= u.cost;
          const action =
            u.cost === null
              ? '<button disabled>已满级</button>'
              : `<button data-action="upgrade" data-id="${u.id}"${
                  affordable ? '' : ' disabled'
                }>升级 · ${u.cost}</button>`;
          return `<div class="shop-card">
            <h3 style="color:#7df3ff">${u.name}</h3>
            <p class="shop-desc">${u.desc}</p>
            <div class="shop-price">等级 ${u.level}/${u.maxLevel}</div>
            ${action}
          </div>`;
        })
        .join('');
    }
  }

  shopMessage(text: string | null): void {
    window.clearTimeout(this.shopMsgTimeout);
    if (text === null) {
      this.shopMessageEl.textContent = '';
      return;
    }
    this.shopMessageEl.textContent = text;
    this.shopMsgTimeout = window.setTimeout(() => {
      this.shopMessageEl.textContent = '';
    }, 2500);
  }

  setSensitivity(displayValue: number): void {
    this.sensStart.value = String(displayValue);
    this.sensPause.value = String(displayValue);
    this.sensStartVal.textContent = String(displayValue);
    this.sensPauseVal.textContent = String(displayValue);
  }
}