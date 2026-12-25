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
  }

  dispose(): void {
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