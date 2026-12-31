/**
 * Moteur Web Audio 100 % pur et soyeux.
 * - Uniquement des oscillateurs sinusoïdaux purs.
 * - Zéro bruit blanc, zéro Math.random(), zéro ConvolverNode, zéro DynamicsCompressorNode.
 * - latencyHint: 'playback', délai filtré passe-bas très léger.
 * - Plafond strict de 16 voix simultanées, lookahead de 30 ms, débranchement auto.
 */

type PianoNote = {
  freq: number;
  start: number;
  duration: number;
  gain: number;
};

const MAX_VOICES = 16;
const LOOKAHEAD_SEC = 0.03;

const N: Record<string, number> = {
  C3: 130.81,
  D3: 146.83,
  Eb3: 155.56,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  Bb5: 932.33,
  B5: 987.77,
  C6: 1046.5,
};

// Nocturne doux et clairement audible au piano feutré (en boucle)
const NOCTURNE_LOOP: PianoNote[] = [
  // Mesure 1 : Fa maj7
  { freq: N.F3, start: 0.0, duration: 3.4, gain: 0.16 },
  { freq: N.C4, start: 0.45, duration: 2.7, gain: 0.13 },
  { freq: N.E4, start: 0.9, duration: 2.5, gain: 0.12 },
  { freq: N.A4, start: 1.35, duration: 2.4, gain: 0.13 },
  { freq: N.G4, start: 2.1, duration: 2.0, gain: 0.12 },
  // Mesure 2 : Ré min9
  { freq: N.D3, start: 3.4, duration: 3.4, gain: 0.16 },
  { freq: N.A3, start: 3.85, duration: 2.6, gain: 0.13 },
  { freq: N.F4, start: 4.3, duration: 2.4, gain: 0.12 },
  { freq: N.E4, start: 4.85, duration: 2.1, gain: 0.11 },
  { freq: N.C5, start: 5.5, duration: 2.2, gain: 0.12 },
  // Mesure 3 : Sib maj7
  { freq: N.Bb3, start: 6.8, duration: 3.2, gain: 0.15 },
  { freq: N.F4, start: 7.25, duration: 2.5, gain: 0.12 },
  { freq: N.A4, start: 7.7, duration: 2.3, gain: 0.12 },
  { freq: N.D5, start: 8.35, duration: 2.3, gain: 0.11 },
  // Mesure 4 : Do 9sus4 -> Do
  { freq: N.C3, start: 10.2, duration: 3.6, gain: 0.16 },
  { freq: N.G3, start: 10.65, duration: 2.8, gain: 0.12 },
  { freq: N.D4, start: 11.1, duration: 2.5, gain: 0.11 },
  { freq: N.E4, start: 11.7, duration: 2.4, gain: 0.12 },
  { freq: N.G4, start: 12.35, duration: 2.1, gain: 0.11 },
];
const NOCTURNE_DURATION = 13.8;

// Mélodie romantique au piano pour le manuscrit secret
const MANUSCRIPT_MELODY: PianoNote[] = [
  { freq: N.C4, start: 0.0, duration: 2.4, gain: 0.17 },
  { freq: N.G4, start: 0.35, duration: 1.9, gain: 0.14 },
  { freq: N.E5, start: 0.72, duration: 2.1, gain: 0.16 },
  { freq: N.D5, start: 1.8, duration: 1.5, gain: 0.14 },
  { freq: N.C5, start: 2.6, duration: 2.0, gain: 0.15 },

  { freq: N.A3, start: 3.7, duration: 2.6, gain: 0.16 },
  { freq: N.E4, start: 4.05, duration: 2.1, gain: 0.13 },
  { freq: N.C5, start: 4.45, duration: 1.9, gain: 0.15 },
  { freq: N.B4, start: 5.45, duration: 1.4, gain: 0.14 },
  { freq: N.A4, start: 6.25, duration: 2.2, gain: 0.14 },

  { freq: N.F3, start: 7.4, duration: 2.8, gain: 0.17 },
  { freq: N.C4, start: 7.75, duration: 2.2, gain: 0.13 },
  { freq: N.A4, start: 8.15, duration: 1.8, gain: 0.15 },
  { freq: N.C5, start: 9.05, duration: 1.6, gain: 0.15 },
  { freq: N.D5, start: 9.85, duration: 1.5, gain: 0.14 },

  { freq: N.G3, start: 10.9, duration: 2.9, gain: 0.16 },
  { freq: N.D4, start: 11.25, duration: 2.2, gain: 0.13 },
  { freq: N.B4, start: 11.7, duration: 2.0, gain: 0.14 },
  { freq: N.G4, start: 12.7, duration: 2.5, gain: 0.13 },
  { freq: N.C5, start: 13.8, duration: 3.4, gain: 0.15 },
  { freq: N.E5, start: 14.15, duration: 3.2, gain: 0.12 },
];

const ENVELOPE_ARPEGGIO: PianoNote[] = [
  { freq: N.F3, start: 0.0, duration: 2.8, gain: 0.18 },
  { freq: N.C4, start: 0.14, duration: 2.6, gain: 0.16 },
  { freq: N.F4, start: 0.28, duration: 2.5, gain: 0.16 },
  { freq: N.A4, start: 0.42, duration: 2.4, gain: 0.15 },
  { freq: N.C5, start: 0.56, duration: 2.5, gain: 0.15 },
  { freq: N.E5, start: 0.7, duration: 2.8, gain: 0.14 },
  { freq: N.G5, start: 0.86, duration: 3.0, gain: 0.12 },
];

// Gamme pentatonique déterministe (zéro Math.random)
const CHIME_SCALE = [N.F4, N.A4, N.C5, N.D5, N.E5, N.G5, N.A5, N.C6];

class PureAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFilter: BiquadFilterNode | null = null;
  private feedbackGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private activeVoices = 0;
  private chimeIndex = 0;
  private ambientTimer: number | null = null;
  private scheduledTimers: Set<number> = new Set();
  private ambientEnabled = true;
  private ambientStarted = false;
  private ambientVolumeScale = 1.0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx({ latencyHint: 'playback' });

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.92;
      this.masterGain.connect(this.ctx.destination);

      // Écho très léger filtré passe-bas pour une résonance feutrée sans aucun grain
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.36;

      this.delayFilter = this.ctx.createBiquadFilter();
      this.delayFilter.type = 'lowpass';
      this.delayFilter.frequency.value = 1650;
      this.delayFilter.Q.value = 0.55;

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.24;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.24;

      this.delayNode.connect(this.delayFilter);
      this.delayFilter.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      this.delayFilter.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().then(() => {
        if (this.ambientEnabled && !this.ambientStarted) {
          this.startAmbientLoop();
        }
      });
    }
    return this.ctx;
  }

  private playSineVoice(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    attack = 0.022
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.delayNode) return;
    if (this.activeVoices >= MAX_VOICES) return;

    this.activeVoices += 1;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    const stopAt = startTime + duration + 0.06;
    osc.onended = () => {
      try {
        osc.disconnect();
        env.disconnect();
      } catch {
        // Nœud déjà débranché
      }
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    };

    osc.start(startTime);
    osc.stop(stopAt);
  }

  private playPianoTone(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    attack = 0.024
  ): void {
    // Fondamentale chaleureuse
    this.playSineVoice(freq, startTime, duration, peakGain, attack);
    // Harmonique d'octave douce pour timbre de piano feutré si voix disponibles
    if (this.activeVoices <= MAX_VOICES - 2) {
      this.playSineVoice(freq * 2, startTime, duration * 0.58, peakGain * 0.24, 0.015);
    }
  }

  private playNoteList(notes: PianoNote[], scale = 1.0): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Planifie directement sur l'horloge Web Audio avec lookahead de 30 ms
    const base = ctx.currentTime + LOOKAHEAD_SEC;
    for (const note of notes) {
      this.playPianoTone(note.freq, base + note.start, note.duration, note.gain * scale, 0.02);
    }
  }

  private startAmbientLoop(): void {
    if (!this.ambientEnabled) return;
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.ambientStarted = true;

    const runCycle = () => {
      if (!this.ambientEnabled || !this.ctx || this.ctx.state !== 'running') return;
      if (typeof document !== 'undefined' && document.hidden) return;
      const base = this.ctx.currentTime + LOOKAHEAD_SEC;
      for (const note of NOCTURNE_LOOP) {
        const delayMs = Math.max(0, note.start * 1000);
        if (delayMs <= 40) {
          this.playPianoTone(note.freq, base + note.start, note.duration, note.gain * this.ambientVolumeScale, 0.04);
        } else {
          const id = window.setTimeout(() => {
            this.scheduledTimers.delete(id);
            if (!this.ambientEnabled || !this.ctx || this.ctx.state !== 'running' || document.hidden) return;
            this.playPianoTone(
              note.freq,
              this.ctx.currentTime + LOOKAHEAD_SEC,
              note.duration,
              note.gain * this.ambientVolumeScale,
              0.04
            );
          }, delayMs);
          this.scheduledTimers.add(id);
        }
      }
    };

    runCycle();
    this.ambientTimer = window.setInterval(runCycle, NOCTURNE_DURATION * 1000);
  }

  public unlockFromGesture(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'running' && this.ambientEnabled && !this.ambientStarted) {
      this.startAmbientLoop();
    }
  }

  public clearScheduledMelodies(): void {
    for (const id of this.scheduledTimers) {
      window.clearTimeout(id);
    }
    this.scheduledTimers.clear();
  }

  public setAmbientMusic(enabled: boolean): void {
    this.ambientEnabled = enabled;
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    this.ambientStarted = false;
    if (!enabled) {
      this.clearScheduledMelodies();
      return;
    }

    this.startAmbientLoop();
  }

  public isAmbientEnabled(): boolean {
    return this.ambientEnabled;
  }

  public setAmbientDuck(ducked: boolean): void {
    this.ambientVolumeScale = ducked ? 0.3 : 1.0;
  }

  public playEnvelopeOpen(): void {
    this.playNoteList(ENVELOPE_ARPEGGIO, 1.0);
  }

  public playManuscriptMelody(): void {
    this.setAmbientDuck(true);
    this.playNoteList(MANUSCRIPT_MELODY, 0.92);
    const restoreId = window.setTimeout(() => {
      this.scheduledTimers.delete(restoreId);
      this.setAmbientDuck(false);
    }, 17800);
    this.scheduledTimers.add(restoreId);
  }

  public playFireworkChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const base = ctx.currentTime + LOOKAHEAD_SEC;
    const f1 = CHIME_SCALE[this.chimeIndex % CHIME_SCALE.length];
    const f2 = CHIME_SCALE[(this.chimeIndex + 2) % CHIME_SCALE.length];
    this.chimeIndex = (this.chimeIndex + 1) % CHIME_SCALE.length;

    this.playSineVoice(f1, base, 1.8, 0.13, 0.014);
    this.playSineVoice(f2, base + 0.08, 1.6, 0.085, 0.014);
  }

  public playLanternNote(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const base = ctx.currentTime + LOOKAHEAD_SEC;
    this.playPianoTone(N.F4, base, 1.9, 0.12, 0.025);
    this.playPianoTone(N.A4, base + 0.12, 2.0, 0.11, 0.025);
    this.playPianoTone(N.C5, base + 0.24, 2.3, 0.11, 0.025);
  }

  public dispose(): void {
    this.ambientEnabled = false;
    this.ambientStarted = false;
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    this.clearScheduledMelodies();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const audioEngine = new PureAudioEngine();
