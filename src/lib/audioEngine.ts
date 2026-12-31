/**
 * Moteur Web Audio 100 % pur et unique : « Vive le vent » (Jingle Bells) au piano.
 * - Musique unique du site : aucun autre son, carillon, arpège ni mélodie concurrente.
 * - Uniquement des oscillateurs sinusoïdaux purs (harmoniques de piano claires et naturelles).
 * - Zéro bruit blanc, zéro Math.random(), zéro ConvolverNode, zéro DynamicsCompressorNode.
 * - Planification lookahead précise sur l'horloge Web Audio, débranchement automatique.
 */

type PianoNote = {
  freq: number;
  start: number;
  duration: number;
  gain: number;
  isBass?: boolean;
};

const MAX_VOICES = 20;
const LOOKAHEAD_SEC = 0.03;
const SCHEDULER_INTERVAL_MS = 85;
const SCHEDULE_AHEAD_SEC = 0.26;

// Do majeur : tonalité la plus claire et immédiatement reconnaissable de « Vive le vent »
const N = {
  C3: 130.81,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

// Tempo joyeux et classique de Noël : ~130 BPM (0.46 s par temps)
const BEAT = 0.46;

function m(beat: number, durBeats: number, freq: number, gain = 0.23): PianoNote {
  return {
    start: beat * BEAT,
    duration: Math.max(0.22, durBeats * BEAT * 0.9),
    freq,
    gain,
    isBass: false,
  };
}

function b(beat: number, durBeats: number, freq: number, gain = 0.072): PianoNote {
  return {
    start: beat * BEAT,
    duration: Math.max(0.32, durBeats * BEAT * 0.92),
    freq,
    gain,
    isBass: true,
  };
}

// Refrain exact et limpide de « Vive le vent » (16 mesures en Do majeur, boucle continue)
const VIVE_LE_VENT_MELODY: PianoNote[] = [
  // Mesure 1 (Do) : « Vi-ve le vent »
  b(0, 2.0, N.C3, 0.075),
  b(2, 1.9, N.G3, 0.062),
  m(0, 1.0, N.E5, 0.235),
  m(1, 1.0, N.E5, 0.215),
  m(2, 2.0, N.E5, 0.245),

  // Mesure 2 (Do) : « vi-ve le vent »
  b(4, 2.0, N.C3, 0.075),
  b(6, 1.9, N.G3, 0.062),
  m(4, 1.0, N.E5, 0.235),
  m(5, 1.0, N.E5, 0.215),
  m(6, 2.0, N.E5, 0.245),

  // Mesure 3 (Do) : « vi-ve le vent d’hi- »
  b(8, 2.0, N.C3, 0.075),
  b(10, 1.9, N.E3, 0.062),
  m(8, 1.0, N.E5, 0.235),
  m(9, 1.0, N.G5, 0.25),
  m(10, 1.5, N.C5, 0.23),
  m(11.5, 0.5, N.D5, 0.215),

  // Mesure 4 (Do) : « -ver »
  b(12, 2.0, N.C3, 0.075),
  b(14, 1.9, N.G3, 0.062),
  m(12, 3.8, N.E5, 0.245),

  // Mesure 5 (Fa) : « Qui s’en va sif-flant, »
  b(16, 2.0, N.F3, 0.078),
  b(18, 1.9, N.A3, 0.062),
  m(16, 1.0, N.F5, 0.24),
  m(17, 1.0, N.F5, 0.22),
  m(18, 1.5, N.F5, 0.24),
  m(19.5, 0.5, N.F5, 0.205),

  // Mesure 6 (Do) : « souf-flant dans les »
  b(20, 2.0, N.C3, 0.075),
  b(22, 1.9, N.G3, 0.062),
  m(20, 1.0, N.F5, 0.235),
  m(21, 1.0, N.E5, 0.23),
  m(22, 1.0, N.E5, 0.22),
  m(23, 0.5, N.E5, 0.2),
  m(23.5, 0.5, N.E5, 0.21),

  // Mesure 7 (Sol7) : « grands sa-pins verts »
  b(24, 2.0, N.G3, 0.074),
  b(26, 1.9, N.D4, 0.056),
  m(24, 1.0, N.E5, 0.23),
  m(25, 1.0, N.D5, 0.22),
  m(26, 1.0, N.D5, 0.215),
  m(27, 1.0, N.E5, 0.235),

  // Mesure 8 (Sol7)
  b(28, 2.0, N.G3, 0.074),
  b(30, 1.9, N.B3, 0.06),
  m(28, 2.0, N.D5, 0.235),
  m(30, 2.0, N.G5, 0.25),

  // Mesure 9 (Do) : « Vi-ve le vent »
  b(32, 2.0, N.C3, 0.075),
  b(34, 1.9, N.G3, 0.062),
  m(32, 1.0, N.E5, 0.238),
  m(33, 1.0, N.E5, 0.218),
  m(34, 2.0, N.E5, 0.248),

  // Mesure 10 (Do) : « vi-ve le vent »
  b(36, 2.0, N.C3, 0.075),
  b(38, 1.9, N.G3, 0.062),
  m(36, 1.0, N.E5, 0.238),
  m(37, 1.0, N.E5, 0.218),
  m(38, 2.0, N.E5, 0.248),

  // Mesure 11 (Do) : « vi-ve le vent d’hi- »
  b(40, 2.0, N.C3, 0.075),
  b(42, 1.9, N.E3, 0.062),
  m(40, 1.0, N.E5, 0.238),
  m(41, 1.0, N.G5, 0.252),
  m(42, 1.5, N.C5, 0.232),
  m(43.5, 0.5, N.D5, 0.218),

  // Mesure 12 (Do) : « -ver »
  b(44, 2.0, N.C3, 0.075),
  b(46, 1.9, N.G3, 0.062),
  m(44, 3.8, N.E5, 0.248),

  // Mesure 13 (Fa) : « Boule de neige et »
  b(48, 2.0, N.F3, 0.078),
  b(50, 1.9, N.A3, 0.062),
  m(48, 1.0, N.F5, 0.242),
  m(49, 1.0, N.F5, 0.222),
  m(50, 1.5, N.F5, 0.242),
  m(51.5, 0.5, N.F5, 0.208),

  // Mesure 14 (Do) : « jour de l’an et »
  b(52, 2.0, N.C3, 0.075),
  b(54, 1.9, N.G3, 0.062),
  m(52, 1.0, N.F5, 0.238),
  m(53, 1.0, N.E5, 0.232),
  m(54, 1.0, N.E5, 0.222),
  m(55, 0.5, N.E5, 0.202),
  m(55.5, 0.5, N.E5, 0.212),

  // Mesure 15 (Sol7) : « bon-ne an-née grand- »
  b(56, 2.0, N.G3, 0.076),
  b(58, 1.9, N.B3, 0.062),
  m(56, 1.0, N.G5, 0.255),
  m(57, 1.0, N.G5, 0.242),
  m(58, 1.0, N.F5, 0.238),
  m(59, 1.0, N.D5, 0.228),

  // Mesure 16 (Do) : « -mère ! »
  b(60, 3.6, N.C3, 0.08),
  b(60, 3.4, N.G3, 0.058),
  b(60, 3.2, N.E4, 0.052),
  m(60, 3.8, N.C5, 0.255),
];

VIVE_LE_VENT_MELODY.sort((a, bItem) => a.start - bItem.start);
const LOOP_DURATION = 65 * BEAT;

class PureAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFilter: BiquadFilterNode | null = null;
  private feedbackGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private activeVoices = 0;
  private schedulerTimer: number | null = null;
  private ambientEnabled = true;
  private ambientStarted = false;
  private loopOriginTime = 0;
  private nextNoteIndex = 0;
  private cycleNumber = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx({ latencyHint: 'playback' });

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.ambientEnabled ? 0.94 : 0.0001;
      this.masterGain.connect(this.ctx.destination);

      // Très légère résonance de piano de salon (courte pour ne jamais brouiller les notes répétées)
      this.delayNode = this.ctx.createDelay(0.6);
      this.delayNode.delayTime.value = 0.2;

      this.delayFilter = this.ctx.createBiquadFilter();
      this.delayFilter.type = 'lowpass';
      this.delayFilter.frequency.value = 2600;
      this.delayFilter.Q.value = 0.45;

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.12;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.13;

      this.delayNode.connect(this.delayFilter);
      this.delayFilter.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      this.delayFilter.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().then(() => {
        if (this.ambientEnabled && !this.ambientStarted) {
          this.startLoop();
        }
      });
    }
    return this.ctx;
  }

  private playSine(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    attack: number,
    sendToDelay: boolean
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
    const knee = Math.min(startTime + duration * 0.24, startTime + 0.18);
    if (duration > 0.28 && knee > startTime + attack + 0.015) {
      env.gain.exponentialRampToValueAtTime(Math.max(0.0002, peakGain * 0.54), knee);
    }
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(this.masterGain);
    if (sendToDelay) {
      env.connect(this.delayNode);
    }

    const stopAt = startTime + duration + 0.04;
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

  private playPianoNote(note: PianoNote, startTime: number): void {
    const { freq, duration, gain, isBass } = note;

    if (isBass) {
      // Accompagnement main gauche discret et chaleureux
      this.playSine(freq, startTime, duration, gain, 0.012, false);
      if (this.activeVoices <= MAX_VOICES - 2) {
        this.playSine(freq * 2, startTime, duration * 0.45, gain * 0.34, 0.01, false);
      }
      return;
    }

    // Mélodie principale « Vive le vent » : attaque nette de piano acoustique et timbre cristallin
    this.playSine(freq, startTime, duration, gain, 0.006, true);
    if (this.activeVoices <= MAX_VOICES - 2) {
      this.playSine(freq * 2, startTime, duration * 0.42, gain * 0.38, 0.005, false);
    }
    if (this.activeVoices <= MAX_VOICES - 3) {
      this.playSine(freq * 3, startTime, duration * 0.22, gain * 0.14, 0.004, false);
    }
    if (this.activeVoices <= MAX_VOICES - 4) {
      this.playSine(freq * 4, startTime, Math.min(duration * 0.14, 0.16), gain * 0.055, 0.003, false);
    }
  }

  private scheduleWindow(): void {
    if (!this.ambientEnabled || !this.ctx || !this.masterGain || this.ctx.state !== 'running') {
      return;
    }
    if (typeof document !== 'undefined' && document.hidden) {
      this.loopOriginTime = this.ctx.currentTime + LOOKAHEAD_SEC;
      this.nextNoteIndex = 0;
      this.cycleNumber = 0;
      return;
    }

    const now = this.ctx.currentTime;
    const horizon = now + SCHEDULE_AHEAD_SEC;

    const currentNoteTime =
      this.loopOriginTime +
      this.cycleNumber * LOOP_DURATION +
      VIVE_LE_VENT_MELODY[this.nextNoteIndex].start;
    if (currentNoteTime < now - 0.5) {
      this.loopOriginTime = now + LOOKAHEAD_SEC;
      this.nextNoteIndex = 0;
      this.cycleNumber = 0;
    }

    let guard = 0;
    while (guard < 24) {
      const note = VIVE_LE_VENT_MELODY[this.nextNoteIndex];
      const scheduledAt = this.loopOriginTime + this.cycleNumber * LOOP_DURATION + note.start;
      if (scheduledAt > horizon) break;

      if (scheduledAt >= now - 0.02) {
        this.playPianoNote(note, Math.max(scheduledAt, now + 0.008));
      }

      this.nextNoteIndex += 1;
      if (this.nextNoteIndex >= VIVE_LE_VENT_MELODY.length) {
        this.nextNoteIndex = 0;
        this.cycleNumber += 1;
      }
      guard += 1;
    }
  }

  private startLoop(): void {
    if (!this.ambientEnabled) return;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setTargetAtTime(0.94, ctx.currentTime, 0.04);

    this.ambientStarted = true;
    this.loopOriginTime = ctx.currentTime + LOOKAHEAD_SEC + 0.04;
    this.nextNoteIndex = 0;
    this.cycleNumber = 0;

    this.scheduleWindow();
    this.schedulerTimer = window.setInterval(() => {
      this.scheduleWindow();
    }, SCHEDULER_INTERVAL_MS);
  }

  public unlockFromGesture(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'running' && this.ambientEnabled && !this.ambientStarted) {
      this.startLoop();
    }
  }

  public setAmbientMusic(enabled: boolean): void {
    this.ambientEnabled = enabled;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.ambientStarted = false;

    if (!enabled) {
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
      }
      return;
    }

    this.startLoop();
  }

  public isAmbientEnabled(): boolean {
    return this.ambientEnabled;
  }

  // Aucune autre musique ni effet sonore concurrent : toutes les interactions préservent « Vive le vent »
  public setAmbientDuck(_ducked: boolean): void {
    // Volontairement inactif : la mélodie reste unique et constante
  }

  public clearScheduledMelodies(): void {
    // Rien à annuler en dehors de la boucle unique
  }

  public playEnvelopeOpen(): void {
    this.unlockFromGesture();
  }

  public playManuscriptMelody(): void {
    this.unlockFromGesture();
  }

  public playFireworkChime(): void {
    this.unlockFromGesture();
  }

  public playLanternNote(): void {
    this.unlockFromGesture();
  }

  public dispose(): void {
    this.ambientEnabled = false;
    this.ambientStarted = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const audioEngine = new PureAudioEngine();
