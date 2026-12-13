// Procedural Web Audio API sound & serene ambient background engine

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted = false;
  private isMusicPlaying = false;
  private musicTimer: number | null = null;
  private musicMasterGain: GainNode | null = null;
  private noteIndex = 0;

  // Serene Hijaz/Nahawand-inspired gentle pentatonic-style frequencies (D minor / Hijaz warm timbre)
  private readonly melodyNotes = [
    293.66, // D4
    349.23, // F4
    440.0,  // A4
    523.25, // C5
    440.0,  // A4
    392.0,  // G4
    349.23, // F4
    329.63, // E4
    293.66, // D4
    440.0,  // A4
    587.33, // D5
    523.25, // C5
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.musicMasterGain && this.ctx) {
      this.musicMasterGain.gain.setTargetAtTime(
        muted ? 0 : 0.045,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public startAmbientMusic(): void {
    if (this.isMusicPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isMusicPlaying = true;
    this.musicMasterGain = ctx.createGain();
    this.musicMasterGain.gain.value = this.isMuted ? 0 : 0.045;
    this.musicMasterGain.connect(ctx.destination);

    const playNextNote = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicMasterGain) return;
      if (!this.isMuted) {
        const now = this.ctx.currentTime;
        const freq = this.melodyNotes[this.noteIndex % this.melodyNotes.length];
        this.noteIndex += 1;

        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.55, now + 0.18);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

        osc.connect(noteGain);
        noteGain.connect(this.musicMasterGain);

        osc.start(now);
        osc.stop(now + 2.2);
      }
      this.musicTimer = window.setTimeout(playNextNote, 1550);
    };

    playNextNote();
  }

  public stopAmbientMusic(): void {
    this.isMusicPlaying = false;
    if (this.musicTimer !== null) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playClick(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.055);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  public playSuccess(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Bright golden chime arpeggio
    const freqs = [523.25, 659.25, 783.99, 1046.5];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + i * 0.07;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.11, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.48);
    });
  }

  public playError(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(175, now + 0.16);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public playChestUnlock(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const start = now + i * 0.09;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.7);
    });
  }

  public playVictory(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const fanfare = [
      { f: 523.25, t: 0, d: 0.4 },
      { f: 659.25, t: 0.11, d: 0.4 },
      { f: 783.99, t: 0.22, d: 0.45 },
      { f: 1046.5, t: 0.36, d: 0.9 },
      { f: 1318.51, t: 0.52, d: 1.0 },
    ];

    fanfare.forEach(({ f, t, d }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + t;
      osc.frequency.setValueAtTime(f, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + d);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + d + 0.05);
    });
  }
}

export const soundEngine = new SoundEngine();
