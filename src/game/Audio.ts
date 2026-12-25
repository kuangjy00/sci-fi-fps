interface ToneOpts {
  type: OscillatorType;
  from: number;
  to: number;
  dur: number;
  vol: number;
  delay?: number;
}

interface NoiseOpts {
  dur: number;
  vol: number;
  filter: BiquadFilterType;
  from: number;
  to: number;
  delay?: number;
}

/** 全部音效由 WebAudio 程序化合成,不依赖任何外部音频文件。 */
export class AudioSystem {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;

  private musicGain: GainNode | null = null;
  private schedTimer: number | null = null;
  private nextStepTime = 0;
  private step = 0;
  private musicIntensity = 0;
  private musicEnabled = true;
  private droneOscs: OscillatorNode[] = [];

  /** 必须在用户手势中调用(点击开始/继续按钮)。 */
  unlock(): void {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.4;
      this.master.connect(this.ctx.destination);

      const buf = this.ctx.createBuffer(
        1,
        this.ctx.sampleRate,
        this.ctx.sampleRate
      );
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuf = buf;
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    this.startMusic();
  }

  dispose(): void {
    if (this.schedTimer !== null) {
      window.clearInterval(this.schedTimer);
      this.schedTimer = null;
    }
    for (const o of this.droneOscs) {
      try {
        o.stop();
      } catch {
        // 已停止
      }
    }
    this.droneOscs = [];
    this.musicGain = null;
    if (this.ctx) {
      void this.ctx.close();
    }
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
  }

  shoot(weaponId: string): void {
    switch (weaponId) {
      case 'smg':
        this.noise({ dur: 0.07, vol: 0.32, filter: 'lowpass', from: 3500, to: 600 });
        this.tone({ type: 'square', from: 300, to: 80, dur: 0.05, vol: 0.18 });
        break;
      case 'shotgun':
        this.noise({ dur: 0.2, vol: 0.7, filter: 'lowpass', from: 1500, to: 150 });
        this.tone({ type: 'square', from: 150, to: 40, dur: 0.16, vol: 0.4 });
        break;
      case 'sniper':
        this.noise({ dur: 0.3, vol: 0.6, filter: 'lowpass', from: 4000, to: 200 });
        this.tone({ type: 'sawtooth', from: 900, to: 80, dur: 0.2, vol: 0.3 });
        break;
      case 'plasma':
        this.tone({ type: 'sawtooth', from: 1200, to: 150, dur: 0.18, vol: 0.32 });
        this.tone({ type: 'sine', from: 400, to: 100, dur: 0.18, vol: 0.28 });
        break;
      default:
        this.noise({ dur: 0.09, vol: 0.45, filter: 'lowpass', from: 3000, to: 400 });
        this.tone({ type: 'square', from: 240, to: 60, dur: 0.07, vol: 0.24 });
    }
  }

  enemyShoot(): void {
    this.tone({ type: 'sawtooth', from: 620, to: 120, dur: 0.18, vol: 0.16 });
    this.noise({ dur: 0.1, vol: 0.1, filter: 'highpass', from: 1200, to: 2400 });
  }

  enemyHit(): void {
    this.tone({ type: 'square', from: 520, to: 320, dur: 0.06, vol: 0.16 });
  }

  /** M1:爆头命中的清脆高频提示音,与普通命中区分。 */
  headshotPing(): void {
    this.tone({ type: 'sine', from: 1400, to: 1900, dur: 0.07, vol: 0.2 });
    this.tone({ type: 'sine', from: 2100, to: 2600, dur: 0.05, vol: 0.12, delay: 0.03 });
  }

  /** M1:连杀档位播报音,tier 越大音越高、层数越多。 */
  comboTier(tier: number): void {
    const base = 440 * Math.pow(1.12, Math.min(tier, 8));
    this.tone({ type: 'square', from: base, to: base, dur: 0.07, vol: 0.16 });
    this.tone({ type: 'square', from: base * 1.25, to: base * 1.25, dur: 0.07, vol: 0.16, delay: 0.07 });
    if (tier >= 3) {
      this.tone({ type: 'square', from: base * 1.5, to: base * 1.5, dur: 0.12, vol: 0.18, delay: 0.14 });
    }
    if (tier >= 5) {
      this.tone({ type: 'sawtooth', from: base * 2, to: base * 2, dur: 0.16, vol: 0.12, delay: 0.2 });
    }
  }

  /** M1:冲刺冷却完毕的轻提示。 */
  dashReady(): void {
    this.tone({ type: 'sine', from: 700, to: 1000, dur: 0.06, vol: 0.1 });
  }

  enemyDeath(): void {
    this.noise({ dur: 0.35, vol: 0.5, filter: 'lowpass', from: 2200, to: 100 });
    this.tone({ type: 'sine', from: 200, to: 40, dur: 0.3, vol: 0.35 });
  }

  playerHit(): void {
    this.tone({ type: 'sine', from: 130, to: 45, dur: 0.22, vol: 0.5 });
    this.noise({ dur: 0.15, vol: 0.3, filter: 'lowpass', from: 800, to: 100 });
  }

  reload(): void {
    this.noise({ dur: 0.04, vol: 0.25, filter: 'highpass', from: 1800, to: 2400 });
    this.noise({ dur: 0.05, vol: 0.3, filter: 'highpass', from: 1200, to: 1800, delay: 0.18 });
    this.tone({ type: 'square', from: 220, to: 160, dur: 0.05, vol: 0.15, delay: 0.5 });
  }

  empty(): void {
    this.tone({ type: 'square', from: 800, to: 500, dur: 0.04, vol: 0.2 });
  }

  jump(): void {
    this.tone({ type: 'sine', from: 280, to: 520, dur: 0.12, vol: 0.14 });
  }

  land(): void {
    this.noise({ dur: 0.07, vol: 0.28, filter: 'lowpass', from: 600, to: 100 });
  }

  waveStart(): void {
    this.tone({ type: 'square', from: 440, to: 440, dur: 0.12, vol: 0.18 });
    this.tone({ type: 'square', from: 660, to: 660, dur: 0.14, vol: 0.18, delay: 0.16 });
  }

  waveClear(): void {
    this.tone({ type: 'square', from: 523, to: 523, dur: 0.1, vol: 0.16 });
    this.tone({ type: 'square', from: 784, to: 784, dur: 0.16, vol: 0.16, delay: 0.12 });
  }

  purchase(): void {
    this.tone({ type: 'square', from: 523, to: 523, dur: 0.07, vol: 0.15 });
    this.tone({ type: 'square', from: 659, to: 659, dur: 0.07, vol: 0.15, delay: 0.08 });
    this.tone({ type: 'square', from: 784, to: 784, dur: 0.12, vol: 0.15, delay: 0.16 });
  }

  deny(): void {
    this.tone({ type: 'sawtooth', from: 170, to: 110, dur: 0.22, vol: 0.22 });
  }

  uiClick(): void {
    this.tone({ type: 'square', from: 700, to: 480, dur: 0.05, vol: 0.13 });
  }

  pickup(): void {
    this.tone({ type: 'sine', from: 600, to: 900, dur: 0.1, vol: 0.2 });
    this.tone({ type: 'sine', from: 900, to: 1250, dur: 0.12, vol: 0.18, delay: 0.08 });
  }

  creditPickup(): void {
    this.tone({ type: 'square', from: 880, to: 880, dur: 0.06, vol: 0.14 });
    this.tone({ type: 'square', from: 1175, to: 1175, dur: 0.1, vol: 0.14, delay: 0.07 });
  }

  dash(): void {
    this.noise({ dur: 0.18, vol: 0.3, filter: 'bandpass', from: 400, to: 2200 });
  }

  explosion(): void {
    this.noise({ dur: 0.5, vol: 0.8, filter: 'lowpass', from: 3000, to: 60 });
    this.tone({ type: 'sine', from: 90, to: 28, dur: 0.45, vol: 0.6 });
  }

  bossSpawn(): void {
    this.tone({ type: 'sawtooth', from: 90, to: 38, dur: 0.9, vol: 0.5 });
    this.noise({ dur: 0.7, vol: 0.35, filter: 'lowpass', from: 500, to: 80 });
  }

  upgrade(): void {
    this.tone({ type: 'square', from: 659, to: 659, dur: 0.07, vol: 0.15 });
    this.tone({ type: 'square', from: 880, to: 880, dur: 0.07, vol: 0.15, delay: 0.08 });
    this.tone({ type: 'square', from: 1047, to: 1047, dur: 0.14, vol: 0.15, delay: 0.16 });
  }

  /** M3:任务事件开始 — 双音警报。 */
  missionStart(): void {
    this.tone({ type: 'square', from: 660, to: 660, dur: 0.1, vol: 0.16 });
    this.tone({ type: 'square', from: 880, to: 880, dur: 0.12, vol: 0.16, delay: 0.12 });
    this.tone({ type: 'square', from: 660, to: 660, dur: 0.1, vol: 0.13, delay: 0.28 });
  }

  /** M3:任务成功 — 上行琶音。 */
  missionSuccess(): void {
    this.tone({ type: 'square', from: 523, to: 523, dur: 0.08, vol: 0.15 });
    this.tone({ type: 'square', from: 659, to: 659, dur: 0.08, vol: 0.15, delay: 0.09 });
    this.tone({ type: 'square', from: 784, to: 784, dur: 0.08, vol: 0.15, delay: 0.18 });
    this.tone({ type: 'square', from: 1047, to: 1047, dur: 0.18, vol: 0.17, delay: 0.27 });
  }

  /** M3:任务失败 — 下行警示。 */
  missionFail(): void {
    this.tone({ type: 'sawtooth', from: 320, to: 160, dur: 0.25, vol: 0.18 });
    this.tone({ type: 'sawtooth', from: 240, to: 110, dur: 0.3, vol: 0.15, delay: 0.18 });
  }

  // ---------------- M4:协同/进化音效(短促,不打断战斗) ----------------

  /** 雷暴连锁的电弧劈击声。 */
  chainZap(): void {
    this.tone({ type: 'sawtooth', from: 1500, to: 280, dur: 0.08, vol: 0.13 });
    this.noise({ dur: 0.06, vol: 0.1, filter: 'highpass', from: 2200, to: 4200 });
  }

  /** 熔毁爆破的低频闷爆。 */
  meltdown(): void {
    this.noise({ dur: 0.28, vol: 0.38, filter: 'lowpass', from: 1400, to: 90 });
    this.tone({ type: 'sine', from: 150, to: 42, dur: 0.24, vol: 0.32 });
  }

  // ---------------- M5:精英词缀 / BOSS 三阶段音效 ----------------

  /** 精英敌人登场的紧凑双音警示。 */
  eliteSpawn(): void {
    this.tone({ type: 'square', from: 520, to: 520, dur: 0.08, vol: 0.14 });
    this.tone({ type: 'square', from: 780, to: 780, dur: 0.1, vol: 0.14, delay: 0.09 });
  }

  /** 护盾体破盾的玻璃质感碎裂声。 */
  shieldBreak(): void {
    this.noise({ dur: 0.16, vol: 0.24, filter: 'highpass', from: 2600, to: 5200 });
    this.tone({ type: 'sine', from: 1600, to: 500, dur: 0.14, vol: 0.16 });
  }

  /** 锁定激光充能的上行锯齿扫频(预警期播放)。 */
  bossCharge(): void {
    this.tone({ type: 'sawtooth', from: 200, to: 1400, dur: 1.25, vol: 0.12 });
  }

  /** 激光开火的撕裂声。 */
  laserFire(): void {
    this.tone({ type: 'sawtooth', from: 1800, to: 300, dur: 0.4, vol: 0.2 });
    this.noise({ dur: 0.35, vol: 0.2, filter: 'bandpass', from: 900, to: 2400 });
  }

  /** 轨道轰炸预警的下行呼啸。 */
  orbitalWarn(): void {
    this.tone({ type: 'sine', from: 1500, to: 350, dur: 0.9, vol: 0.13 });
    this.tone({ type: 'square', from: 300, to: 300, dur: 0.1, vol: 0.12, delay: 0.95 });
  }

  /** BOSS 阶段切换的低沉号角。 */
  bossPhase(): void {
    this.tone({ type: 'sawtooth', from: 110, to: 110, dur: 0.3, vol: 0.22 });
    this.tone({ type: 'sawtooth', from: 165, to: 165, dur: 0.35, vol: 0.2, delay: 0.22 });
    this.tone({ type: 'sawtooth', from: 220, to: 190, dur: 0.5, vol: 0.22, delay: 0.46 });
  }

  /** 相位猎手启动的上行扫频。 */
  phaseBurst(): void {
    this.tone({ type: 'sine', from: 520, to: 1500, dur: 0.12, vol: 0.13 });
    this.tone({ type: 'sine', from: 900, to: 1900, dur: 0.1, vol: 0.09, delay: 0.06 });
  }

  /** 协同成型(流派凑齐)的三音确认。 */
  synergyActive(): void {
    this.tone({ type: 'square', from: 523, to: 523, dur: 0.08, vol: 0.15 });
    this.tone({ type: 'square', from: 784, to: 784, dur: 0.08, vol: 0.15, delay: 0.09 });
    this.tone({ type: 'square', from: 1047, to: 1047, dur: 0.16, vol: 0.17, delay: 0.18 });
  }

  // ---------------- 自适应音乐(A4) ----------------

  get musicOn(): boolean {
    return this.musicEnabled;
  }

  setMusicEnabled(on: boolean): void {
    this.musicEnabled = on;
    if (this.ctx && this.musicGain) {
      this.musicGain.gain.setTargetAtTime(on ? 0.5 : 0, this.ctx.currentTime, 0.05);
    }
  }

  /** 0-3 档强度:波次/连杀/BOSS 越高,叠加的乐器层越多。 */
  updateMusic(intensity: number): void {
    this.musicIntensity = Math.max(0, Math.min(3, Math.round(intensity)));
  }

  private startMusic(): void {
    if (!this.ctx || !this.master || this.schedTimer !== null) return;
    const ctx = this.ctx;
    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = this.musicEnabled ? 0.5 : 0;
    this.musicGain.connect(this.master);

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 300;
    const padGain = ctx.createGain();
    padGain.gain.value = 0.05;
    padFilter.connect(padGain);
    padGain.connect(this.musicGain);
    for (const [freq, det] of [
      [55, 0],
      [55, 6],
      [110, -6],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      osc.detune.value = det;
      osc.connect(padFilter);
      osc.start();
      this.droneOscs.push(osc);
    }

    this.nextStepTime = ctx.currentTime + 0.1;
    this.step = 0;
    this.schedTimer = window.setInterval(() => this.scheduleSteps(), 90);
  }

  private scheduleSteps(): void {
    if (!this.ctx) return;
    const stepDur = 60 / 132 / 4;
    while (this.nextStepTime < this.ctx.currentTime + 0.25) {
      this.scheduleStep(this.step, this.nextStepTime);
      this.step = (this.step + 1) % 64;
      this.nextStepTime += stepDur;
    }
  }

  private scheduleStep(step: number, t: number): void {
    const i = this.musicIntensity;
    const bar = Math.floor(step / 16) % 4;
    const root = [110, 87.31, 98, 130.81][bar]; // A2 F2 G2 C3
    if (step % 4 === 0) {
      this.musicTone('sawtooth', root, root, 0.22, 0.09, t, 480);
    }
    if (i >= 3 && step % 4 === 0) {
      this.musicTone('sine', 150, 45, 0.12, 0.28, t);
    }
    if (i >= 3 && step % 8 === 4) {
      this.musicNoise(0.12, 0.1, 'highpass', 1800, 900, t);
    }
    if (i >= 2 && step % 2 === 1) {
      this.musicNoise(0.04, 0.045, 'highpass', 6000, 8000, t);
    }
    if (i >= 2 && step % 2 === 0) {
      const scale = [1, 1.2, 1.333, 1.5, 1.8];
      const n = scale[(step * 3) % 5];
      this.musicTone('square', root * 2 * n, root * 2 * n, 0.09, 0.04, t, 2400);
    }
  }

  private musicTone(
    type: OscillatorType,
    from: number,
    to: number,
    dur: number,
    vol: number,
    at: number,
    lp?: number
  ): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(from, 1), at);
    if (to !== from) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(to, 1), at + dur);
    }
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(g);
    let out: AudioNode = g;
    if (lp) {
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = lp;
      g.connect(f);
      out = f;
    }
    out.connect(this.musicGain);
    osc.start(at);
    osc.stop(at + dur + 0.02);
  }

  private musicNoise(
    dur: number,
    vol: number,
    filter: BiquadFilterType,
    from: number,
    to: number,
    at: number
  ): void {
    if (!this.ctx || !this.musicGain || !this.noiseBuf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = filter;
    f.frequency.setValueAtTime(Math.max(from, 20), at);
    f.frequency.exponentialRampToValueAtTime(Math.max(to, 20), at + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.musicGain);
    src.start(at);
    src.stop(at + dur + 0.02);
  }

  private tone(o: ToneOpts): void {
    if (!this.ctx || !this.master) return;
    const t0 = this.ctx.currentTime + (o.delay ?? 0);
    const osc = this.ctx.createOscillator();
    osc.type = o.type;
    osc.frequency.setValueAtTime(Math.max(o.from, 1), t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(o.to, 1), t0 + o.dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(o.vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + o.dur + 0.02);
  }

  private noise(o: NoiseOpts): void {
    if (!this.ctx || !this.master || !this.noiseBuf) return;
    const t0 = this.ctx.currentTime + (o.delay ?? 0);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = o.filter;
    filter.frequency.setValueAtTime(Math.max(o.from, 20), t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(o.to, 20), t0 + o.dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(o.vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    src.start(t0);
    src.stop(t0 + o.dur + 0.02);
  }
}