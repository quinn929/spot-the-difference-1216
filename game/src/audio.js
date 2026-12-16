export class SynthAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.unlocked = false;
  }
  unlock() {
    try {
      if (!this.ctx) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return;
        this.ctx = new Ctor();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.22;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      this.unlocked = true;
    } catch {
    }
  }
  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.22, this.ctx.currentTime, 0.02);
    }
  }
  toggleMuted() {
    this.setMuted(!this.muted);
    return this.muted;
  }
  tone({ freq, start = 0, duration = 0.16, type = 'sine', gain = 0.5, slideTo = null }) {
    if (!this.ctx || !this.master || this.muted) return;
    try {
      const t0 = this.ctx.currentTime + start;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + duration);
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(env);
      env.connect(this.master);
      osc.start(t0);
      osc.stop(t0 + duration + 0.03);
    } catch {
    }
  }
  playUi() {
    this.tone({ freq: 520, duration: 0.07, type: 'triangle', gain: 0.25 });
  }
  playFind(streak = 0) {
    const base = 660 * Math.pow(1.06, Math.min(5, streak));
    this.tone({ freq: base, duration: 0.16, type: 'triangle', gain: 0.5 });
    this.tone({ freq: base * 1.5, start: 0.07, duration: 0.22, type: 'sine', gain: 0.42 });
    this.tone({ freq: base * 2, start: 0.13, duration: 0.2, type: 'sine', gain: 0.18 });
  }
  playMiss() {
    this.tone({ freq: 170, duration: 0.18, type: 'sawtooth', gain: 0.32, slideTo: 95 });
    this.tone({ freq: 120, start: 0.05, duration: 0.2, type: 'square', gain: 0.12, slideTo: 80 });
  }
  playHint() {
    this.tone({ freq: 880, duration: 0.14, type: 'sine', gain: 0.34 });
    this.tone({ freq: 1174, start: 0.09, duration: 0.16, type: 'sine', gain: 0.3 });
    this.tone({ freq: 1568, start: 0.18, duration: 0.24, type: 'sine', gain: 0.24 });
  }
  playClear() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => {
      this.tone({ freq, start: i * 0.085, duration: 0.32, type: i % 2 ? 'triangle' : 'sine', gain: 0.42 });
    });
    this.tone({ freq: 2093, start: 0.44, duration: 0.5, type: 'sine', gain: 0.2 });
  }
  playTimeUp() {
    this.tone({ freq: 392, duration: 0.28, type: 'triangle', gain: 0.4, slideTo: 196 });
    this.tone({ freq: 294, start: 0.18, duration: 0.4, type: 'sine', gain: 0.32, slideTo: 130 });
  }
}
