export interface TouchCallbacks {
  onMove: (x: number, y: number, sprint: boolean) => void;
  onLook: (dx: number, dy: number) => void;
  onFire: (down: boolean) => void;
  onJump: () => void;
  onReload: () => void;
  onDash: () => void;
  onShop: () => void;
  onPause: () => void;
}

const JOY_RADIUS = 52;
const SPRINT_THRESHOLD = 0.9;

export class TouchControls {
  private root = document.getElementById('touch-controls') as HTMLElement;
  private joyZone = document.getElementById('tc-joy-zone') as HTMLElement;
  private lookZone = document.getElementById('tc-look-zone') as HTMLElement;
  private joyBase = document.getElementById('tc-joy-base') as HTMLElement;
  private joyKnob = document.getElementById('tc-joy-knob') as HTMLElement;
  private fireBtn = document.getElementById('tc-fire') as HTMLElement;

  private joyId: number | null = null;
  private joyOriginX = 0;
  private joyOriginY = 0;
  private lookId: number | null = null;
  private lookLastX = 0;
  private lookLastY = 0;
  private fireId: number | null = null;

  constructor(private cb: TouchCallbacks) {
    this.wireJoystick();
    this.wireLook();
    this.wireButton(this.fireBtn, () => {}, (down) => this.cb.onFire(down));
    this.wireButton(document.getElementById('tc-jump')!, this.cb.onJump);
    this.wireButton(document.getElementById('tc-reload')!, this.cb.onReload);
    this.wireButton(document.getElementById('tc-dash')!, this.cb.onDash);
    this.wireButton(document.getElementById('tc-shop')!, this.cb.onShop);
    this.wireButton(document.getElementById('tc-pause')!, this.cb.onPause);
  }

  setVisible(visible: boolean): void {
    this.root.classList.toggle('hidden', !visible);
    if (!visible) {
      this.resetJoystick();
      this.lookId = null;
      if (this.fireId !== null) {
        this.fireId = null;
        this.cb.onFire(false);
        this.fireBtn.classList.remove('active');
      }
    }
  }

  /** 普通按钮:按下触发一次。hold 版用于持续型按钮(射击)。 */
  private wireButton(
    el: HTMLElement,
    onTap: () => void,
    onHold?: (down: boolean) => void
  ): void {
    if (onHold) {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.fireId !== null) return;
        this.fireId = e.pointerId;
        el.setPointerCapture(e.pointerId);
        el.classList.add('active');
        onHold(true);
      });
      const release = (e: PointerEvent): void => {
        if (e.pointerId !== this.fireId) return;
        this.fireId = null;
        el.classList.remove('active');
        onHold(false);
      };
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      return;
    }
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      onTap();
    });
  }

  private wireJoystick(): void {
    this.joyZone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.joyId !== null) return;
      this.joyId = e.pointerId;
      this.joyZone.setPointerCapture(e.pointerId);
      this.joyOriginX = e.clientX;
      this.joyOriginY = e.clientY;
      this.joyBase.style.display = 'block';
      this.joyBase.style.left = `${e.clientX}px`;
      this.joyBase.style.top = `${e.clientY}px`;
      this.joyKnob.style.transform = 'translate(0px, 0px)';
    });

    this.joyZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyId) return;
      e.preventDefault();
      let dx = e.clientX - this.joyOriginX;
      let dy = e.clientY - this.joyOriginY;
      const len = Math.hypot(dx, dy);
      if (len > JOY_RADIUS) {
        dx = (dx / len) * JOY_RADIUS;
        dy = (dy / len) * JOY_RADIUS;
      }
      this.joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      const x = dx / JOY_RADIUS;
      const y = -dy / JOY_RADIUS;
      this.cb.onMove(x, y, Math.hypot(x, y) > SPRINT_THRESHOLD);
    });

    const release = (e: PointerEvent): void => {
      if (e.pointerId !== this.joyId) return;
      this.resetJoystick();
    };
    this.joyZone.addEventListener('pointerup', release);
    this.joyZone.addEventListener('pointercancel', release);
  }

  private resetJoystick(): void {
    this.joyId = null;
    this.joyBase.style.display = 'none';
    this.joyKnob.style.transform = 'translate(0px, 0px)';
    this.cb.onMove(0, 0, false);
  }

  private wireLook(): void {
    this.lookZone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.lookId !== null) return;
      this.lookId = e.pointerId;
      this.lookZone.setPointerCapture(e.pointerId);
      this.lookLastX = e.clientX;
      this.lookLastY = e.clientY;
    });

    this.lookZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookId) return;
      e.preventDefault();
      this.cb.onLook(e.clientX - this.lookLastX, e.clientY - this.lookLastY);
      this.lookLastX = e.clientX;
      this.lookLastY = e.clientY;
    });

    const release = (e: PointerEvent): void => {
      if (e.pointerId !== this.lookId) return;
      this.lookId = null;
    };
    this.lookZone.addEventListener('pointerup', release);
    this.lookZone.addEventListener('pointercancel', release);
  }
}