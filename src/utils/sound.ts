// Web Audio API synthesized sound effects for quiz, flashcards, and scenarios

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;

  constructor() {
    try {
      const saved = localStorage.getItem('ch08_sound_enabled');
      if (saved !== null) {
        this.enabled = saved === 'true';
      }
    } catch {
      this.enabled = true;
    }
  }

  private getContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(val: boolean): void {
    this.enabled = val;
    try {
      localStorage.setItem('ch08_sound_enabled', String(val));
    } catch {
      // ignore storage failure
    }
    if (val) {
      this.playClick();
    }
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak: number = 0.14,
    delay: number = 0
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick(): void {
    this.tone(580, 0.06, 'sine', 0.08, 0);
  }

  public playFlip(): void {
    this.tone(440, 0.08, 'triangle', 0.08, 0);
    this.tone(660, 0.09, 'sine', 0.07, 0.04);
  }

  public playCorrect(): void {
    // Bright ascending triad chime: C5 - E5 - G5
    this.tone(523.25, 0.14, 'sine', 0.14, 0);
    this.tone(659.25, 0.16, 'sine', 0.14, 0.07);
    this.tone(783.99, 0.28, 'triangle', 0.13, 0.14);
  }

  public playWrong(): void {
    // Gentle low two-step buzzer: E3 -> C3
    this.tone(220, 0.16, 'triangle', 0.14, 0);
    this.tone(164.81, 0.24, 'sawtooth', 0.07, 0.11);
  }

  public playSave(): void {
    this.tone(587.33, 0.11, 'sine', 0.1, 0);
    this.tone(880, 0.18, 'sine', 0.1, 0.08);
  }

  public playComplete(): void {
    // Celebratory C5 - E5 - G5 - C6 arpeggio
    this.tone(523.25, 0.15, 'sine', 0.13, 0);
    this.tone(659.25, 0.15, 'sine', 0.13, 0.08);
    this.tone(783.99, 0.15, 'sine', 0.13, 0.16);
    this.tone(1046.5, 0.42, 'triangle', 0.15, 0.24);
  }
}

export const soundEngine = new SoundEngine();
