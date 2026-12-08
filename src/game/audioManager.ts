/**
 * Phase 3A Unified Game Audio Manager
 * Synthesizes gentle, pleasant procedural Web Audio SFX & ambient fantasy-adventure BGM.
 * - Zero external audio URLs (100% offline/sandbox reliable)
 * - Autoplay-policy safe (only starts after a user interaction)
 * - Overlap throttling so multiple rapid clicks never stack unpleasantly
 * - Pauses ambient BGM automatically when browser tab is hidden
 * - Separate Master, BGM, SFX volume + Mute All controls
 */

export type GameSoundEffect =
  | 'click'
  | 'portal'
  | 'correct'
  | 'partial'
  | 'incorrect'
  | 'star'
  | 'level_up'
  | 'achievement'
  | 'treasure'
  | 'mission_complete'
  | 'victory'
  | 'fireworks'
  | 'countdown';

export interface AudioConfig {
  masterVolume: number; // 0..1
  bgmVolume: number; // 0..1
  sfxVolume: number; // 0..1
  bgmEnabled: boolean;
  sfxEnabled: boolean;
  mutedAll: boolean;
}

export const DEFAULT_AUDIO_CONFIG: AudioConfig = {
  masterVolume: 0.8,
  bgmVolume: 0.35,
  sfxVolume: 0.85,
  bgmEnabled: false, // Opt-in or enabled smoothly after user toggle so learning stays calm by default
  sfxEnabled: true,
  mutedAll: false,
};

class GameAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private config: AudioConfig = { ...DEFAULT_AUDIO_CONFIG };
  private bgmTimer: number | null = null;
  private bgmStep = 0;
  private userUnlocked = false;
  private lastPlayedAt: Partial<Record<GameSoundEffect, number>> = {};
  private visibilityBound = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const CtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!CtxClass) return null;
      this.ctx = new CtxClass();

      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.bgmGain = this.ctx.createGain();

      this.sfxGain.connect(this.masterGain);
      this.bgmGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyGainValues();
    }

    if (!this.visibilityBound && typeof document !== 'undefined') {
      this.visibilityBound = true;
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stopBgmLoop();
        } else if (this.userUnlocked && this.config.bgmEnabled && !this.config.mutedAll) {
          this.startBgmLoop();
        }
      });
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private applyGainValues(): void {
    if (!this.ctx || !this.masterGain || !this.sfxGain || !this.bgmGain) return;
    const now = this.ctx.currentTime;
    const master = this.config.mutedAll ? 0.0001 : Math.max(0.0001, this.config.masterVolume);
    const sfx = this.config.sfxEnabled ? Math.max(0.0001, this.config.sfxVolume) : 0.0001;
    const bgm = this.config.bgmEnabled ? Math.max(0.0001, this.config.bgmVolume) : 0.0001;

    this.masterGain.gain.setTargetAtTime(master, now, 0.03);
    this.sfxGain.gain.setTargetAtTime(sfx, now, 0.03);
    this.bgmGain.gain.setTargetAtTime(bgm, now, 0.06);
  }

  public unlockFromGesture(): void {
    this.userUnlocked = true;
    this.ensureContext();
    if (this.config.bgmEnabled && !this.config.mutedAll && !document.hidden) {
      this.startBgmLoop();
    }
  }

  public setConfig(next: AudioConfig): void {
    this.config = { ...next };
    this.applyGainValues();
    if (this.config.bgmEnabled && !this.config.mutedAll && this.userUnlocked) {
      this.startBgmLoop();
    } else {
      this.stopBgmLoop();
    }
  }

  public getConfig(): AudioConfig {
    return { ...this.config };
  }

  private startBgmLoop(): void {
    if (typeof window === 'undefined' || this.bgmTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Gentle C-major / A-minor floating sky-kingdom pentatonic arpeggio
    const melody = [
      261.63, 329.63, 392.0, 523.25,
      392.0, 329.63, 293.66, 392.0,
      220.0, 261.63, 329.63, 440.0,
      349.23, 329.63, 293.66, 392.0,
    ];

    const playNextBeat = () => {
      if (
        !this.ctx ||
        !this.bgmGain ||
        this.config.mutedAll ||
        !this.config.bgmEnabled ||
        (typeof document !== 'undefined' && document.hidden)
      ) {
        this.stopBgmLoop();
        return;
      }

      const freq = melody[this.bgmStep % melody.length];
      this.bgmStep += 1;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

      osc.connect(gain);
      gain.connect(this.bgmGain);
      osc.start(now);
      osc.stop(now + 0.7);
    };

    playNextBeat();
    this.bgmTimer = window.setInterval(playNextBeat, 680);
  }

  private stopBgmLoop(): void {
    if (this.bgmTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    peakGain: number,
    type: OscillatorType = 'triangle',
    endFreq?: number,
  ): void {
    const ctx = this.ctx;
    const dest = this.sfxGain;
    if (!ctx || !dest) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration * 0.85);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + Math.min(0.025, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  public play(effect: GameSoundEffect, forceEnabledOverride?: boolean): void {
    if (forceEnabledOverride === false) return;
    if (this.config.mutedAll || !this.config.sfxEnabled) return;

    // Throttle duplicate triggers within short window to avoid unpleasant stacking
    const nowMs = Date.now();
    const minGapMs = effect === 'click' ? 60 : effect === 'fireworks' ? 160 : 120;
    const prevMs = this.lastPlayedAt[effect] ?? 0;
    if (nowMs - prevMs < minGapMs) return;
    this.lastPlayedAt[effect] = nowMs;

    this.userUnlocked = true;
    const ctx = this.ensureContext();
    if (!ctx) return;

    switch (effect) {
      case 'click':
        this.playTone(620, 0, 0.06, 0.1, 'triangle', 740);
        break;

      case 'portal':
        // Sci-fi fantasy shimmering ascent
        [392.0, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.playTone(f, i * 0.055, 0.28, 0.12, 'sine');
        });
        break;

      case 'correct':
        // Bright crystal major triad chime
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.playTone(f, i * 0.065, 0.28, 0.16, 'triangle');
        });
        break;

      case 'partial':
        // Warm encouraging two-note step
        [440, 554.37].forEach((f, i) => {
          this.playTone(f, i * 0.09, 0.24, 0.13, 'triangle');
        });
        break;

      case 'incorrect':
        // Gentle, encouraging wooden marimba cadence (never harsh!)
        this.playTone(349.23, 0, 0.16, 0.12, 'sine', 311.13);
        this.playTone(293.66, 0.11, 0.22, 0.11, 'sine', 261.63);
        break;

      case 'star':
        this.playTone(880, 0, 0.16, 0.14, 'sine', 1318.5);
        this.playTone(1318.5, 0.07, 0.2, 0.12, 'triangle');
        break;

      case 'level_up':
      case 'achievement':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          this.playTone(f, i * 0.08, 0.34, 0.16, 'triangle');
        });
        break;

      case 'treasure':
        this.playTone(330, 0, 0.09, 0.12, 'triangle', 440);
        [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
          this.playTone(f, 0.09 + i * 0.06, 0.32, 0.15, 'sine');
        });
        break;

      case 'mission_complete':
        [440, 554.37, 659.25, 880].forEach((f, i) => {
          this.playTone(f, i * 0.075, 0.3, 0.15, 'triangle');
        });
        break;

      case 'victory': {
        const melody = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5];
        const offsets = [0, 0.085, 0.17, 0.27, 0.4, 0.52, 0.66];
        melody.forEach((f, i) => {
          this.playTone(f, offsets[i], 0.38, 0.18, 'triangle');
        });
        break;
      }

      case 'fireworks':
        this.playTone(220, 0, 0.12, 0.1, 'sine', 520);
        this.playTone(980, 0.09, 0.18, 0.11, 'triangle', 1480);
        this.playTone(1240, 0.14, 0.2, 0.09, 'sine', 860);
        break;

      case 'countdown':
        this.playTone(660, 0, 0.11, 0.12, 'sine');
        this.playTone(523.25, 0.13, 0.12, 0.11, 'sine');
        break;
    }
  }
}

export const audioManager = new GameAudioManager();
