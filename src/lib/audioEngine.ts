/**
 * Moteur Web Audio 100 % pur et riche : arrangement grand piano de « Vive le vent ».
 * - Uniquement des oscillateurs sinusoïdaux purs (harmoniques riches + léger désaccord d'unisson chaleureux).
 * - Zéro bruit blanc, zéro Math.random(), zéro ConvolverNode, zéro DynamicsCompressorNode.
 * - Panoramique stéréo naturel (basses légèrement à gauche, mélodie et scintillements à droite).
 * - Plafond strict de 24 voix simultanées, planification lookahead sans gigue, débranchement auto.
 */

type VoiceKind = 'melody' | 'harmony' | 'bass' | 'sparkle';

type PianoNote = {
  freq: number;
  start: number;
  duration: number;
  gain: number;
  kind: VoiceKind;
  pan: number;
};

const MAX_VOICES = 24;
const LOOKAHEAD_SEC = 0.03;
const SCHEDULER_INTERVAL_MS = 90;
const SCHEDULE_AHEAD_SEC = 0.28;

// Fréquences justes (La4 = 440 Hz)
const N = {
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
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
  F6: 1396.91,
};

// Tempo chaleureux de piano de salon : 120 BPM (0.50 s par temps)
const BEAT = 0.5;

// Micro-rubato déterministe très léger pour un toucher humain et vivant
function rubatoShift(beat: number): number {
  return Math.sin(beat * 0.42) * 0.012;
}

function makeNote(
  beat: number,
  durBeats: number,
  freq: number,
  gain: number,
  kind: VoiceKind,
  pan?: number
): PianoNote {
  const defaultPan =
    kind === 'bass'
      ? -0.26
      : kind === 'harmony'
        ? -0.06
        : kind === 'sparkle'
          ? 0.32
          : 0.14;
  return {
    freq,
    start: Math.max(0, beat * BEAT + rubatoShift(beat)),
    duration: Math.max(0.28, durBeats * BEAT),
    gain,
    kind,
    pan: pan ?? defaultPan,
  };
}

// Helpers pour les accompagnements arpégés main gauche façon grand piano
function arpBar(
  notes: PianoNote[],
  barBeat: number,
  b1: number,
  b2: number,
  b3: number,
  b4: number,
  strength = 1.0
): void {
  notes.push(
    makeNote(barBeat + 0.0, 2.2, b1, 0.118 * strength, 'bass', -0.32),
    makeNote(barBeat + 1.0, 1.5, b2, 0.068 * strength, 'harmony', -0.18),
    makeNote(barBeat + 2.0, 1.4, b3, 0.072 * strength, 'harmony', -0.08),
    makeNote(barBeat + 3.0, 1.3, b4, 0.064 * strength, 'harmony', -0.16)
  );
}

// Mélodie richement arrangée de « Vive le vent » (Fa majeur)
const VIVE_LE_VENT_LOOP: PianoNote[] = (() => {
  const p: PianoNote[] = [];

  // === REFRAIN 1 (Mesures 1 à 8) : doux, lumineux, immédiatement reconnaissable ===
  // Mesure 1 (Fa) : « Vi-ve le vent » + léger roulement d'ouverture
  arpBar(p, 0, N.F3, N.C4, N.F4, N.C4, 1.0);
  p.push(
    makeNote(0.0, 1.0, N.A4, 0.155, 'melody'),
    makeNote(0.02, 1.6, N.C5, 0.055, 'sparkle', 0.34),
    makeNote(1.0, 0.96, N.A4, 0.132, 'melody'),
    makeNote(2.0, 1.95, N.A4, 0.165, 'melody'),
    makeNote(2.0, 1.85, N.F4, 0.06, 'harmony', 0.02)
  );

  // Mesure 2 (Fa) : « vi-ve le vent »
  arpBar(p, 4, N.F3, N.C4, N.F4, N.A3, 0.96);
  p.push(
    makeNote(4.0, 0.98, N.A4, 0.15, 'melody'),
    makeNote(5.0, 0.96, N.A4, 0.128, 'melody'),
    makeNote(6.0, 1.95, N.A4, 0.168, 'melody'),
    makeNote(6.0, 1.85, N.C4, 0.058, 'harmony', 0.02)
  );

  // Mesure 3 (Fa) : « vi-ve le vent d'hi- »
  arpBar(p, 8, N.F3, N.C4, N.A3, N.C4, 1.02);
  p.push(
    makeNote(8.0, 0.98, N.A4, 0.158, 'melody'),
    makeNote(9.0, 1.05, N.C5, 0.175, 'melody'),
    makeNote(9.02, 1.3, N.F5, 0.05, 'sparkle', 0.32),
    makeNote(10.0, 1.48, N.F4, 0.15, 'melody'),
    makeNote(11.5, 0.56, N.G4, 0.145, 'melody')
  );

  // Mesure 4 (Fa) : « -ver » + réponse scintillante en écho aigu
  arpBar(p, 12, N.F3, N.C4, N.F4, N.C4, 1.0);
  p.push(
    makeNote(12.0, 3.6, N.A4, 0.172, 'melody'),
    makeNote(12.0, 3.0, N.F4, 0.068, 'harmony', 0.02),
    makeNote(13.5, 1.1, N.C5, 0.052, 'sparkle', 0.28),
    makeNote(14.0, 1.2, N.F5, 0.056, 'sparkle', 0.34),
    makeNote(14.5, 1.6, N.A5, 0.06, 'sparkle', 0.4)
  );

  // Mesure 5 (Sib) : « Qui s'en va sif-flant, souf-flant »
  arpBar(p, 16, N.Bb2, N.F3, N.D4, N.F3, 1.08);
  p.push(
    makeNote(16.0, 1.0, N.Bb4, 0.165, 'melody'),
    makeNote(16.0, 1.6, N.D4, 0.058, 'harmony', 0.02),
    makeNote(17.0, 0.96, N.Bb4, 0.142, 'melody'),
    makeNote(18.0, 1.45, N.Bb4, 0.168, 'melody'),
    makeNote(19.5, 0.54, N.Bb4, 0.132, 'melody')
  );

  // Mesure 6 (Fa)
  arpBar(p, 20, N.F3, N.C4, N.F4, N.C4, 1.02);
  p.push(
    makeNote(20.0, 1.0, N.Bb4, 0.162, 'melody'),
    makeNote(21.0, 1.0, N.A4, 0.158, 'melody'),
    makeNote(22.0, 0.98, N.A4, 0.148, 'melody'),
    makeNote(22.0, 1.5, N.F4, 0.055, 'harmony', 0.02),
    makeNote(23.0, 0.52, N.A4, 0.13, 'melody'),
    makeNote(23.5, 0.52, N.A4, 0.138, 'melody')
  );

  // Mesure 7 (Sol7) : « Dans les grands sa-pins verts »
  arpBar(p, 24, N.G3, N.D4, N.B3, N.F4, 1.05);
  p.push(
    makeNote(24.0, 1.0, N.A4, 0.16, 'melody'),
    makeNote(25.0, 1.0, N.G4, 0.15, 'melody'),
    makeNote(26.0, 1.0, N.G4, 0.145, 'melody'),
    makeNote(27.0, 1.0, N.A4, 0.158, 'melody')
  );

  // Mesure 8 (Do7) : suspension lumineuse avant le retour du thème
  p.push(
    makeNote(28.0, 2.1, N.C3, 0.122, 'bass', -0.32),
    makeNote(28.0, 1.9, N.G4, 0.162, 'melody'),
    makeNote(28.0, 1.8, N.E4, 0.068, 'harmony', -0.02),
    makeNote(29.0, 1.3, N.G3, 0.072, 'harmony', -0.18),
    makeNote(30.0, 2.0, N.C5, 0.175, 'melody'),
    makeNote(30.0, 1.6, N.E4, 0.068, 'harmony', -0.04),
    makeNote(30.5, 1.3, N.Bb3, 0.064, 'harmony', -0.16),
    makeNote(31.0, 1.1, N.G4, 0.056, 'sparkle', 0.28)
  );

  // === REFRAIN 2 (Mesures 9 à 16) : encore plus ample avec tierces et étincelles ===
  // Mesure 9 (Fa)
  arpBar(p, 32, N.F3, N.C4, N.A3, N.C4, 1.08);
  p.push(
    makeNote(32.0, 1.0, N.A4, 0.168, 'melody'),
    makeNote(32.0, 1.2, N.F4, 0.072, 'harmony', 0.04),
    makeNote(32.03, 1.6, N.A5, 0.048, 'sparkle', 0.36),
    makeNote(33.0, 0.96, N.A4, 0.142, 'melody'),
    makeNote(34.0, 1.95, N.A4, 0.174, 'melody'),
    makeNote(34.0, 1.8, N.F4, 0.075, 'harmony', 0.04)
  );

  // Mesure 10 (Fa)
  arpBar(p, 36, N.F3, N.C4, N.F4, N.A3, 1.08);
  p.push(
    makeNote(36.0, 1.0, N.A4, 0.166, 'melody'),
    makeNote(36.0, 1.2, N.F4, 0.07, 'harmony', 0.04),
    makeNote(37.0, 0.96, N.A4, 0.14, 'melody'),
    makeNote(38.0, 1.95, N.A4, 0.175, 'melody'),
    makeNote(38.0, 1.8, N.F4, 0.072, 'harmony', 0.04)
  );

  // Mesure 11 (Fa)
  arpBar(p, 40, N.F3, N.C4, N.A3, N.C4, 1.1);
  p.push(
    makeNote(40.0, 1.0, N.A4, 0.17, 'melody'),
    makeNote(41.0, 1.05, N.C5, 0.184, 'melody'),
    makeNote(41.0, 1.0, N.A4, 0.076, 'harmony', 0.04),
    makeNote(41.02, 1.3, N.C6, 0.048, 'sparkle', 0.36),
    makeNote(42.0, 1.48, N.F4, 0.158, 'melody'),
    makeNote(43.5, 0.56, N.G4, 0.154, 'melody')
  );

  // Mesure 12 (Fa)
  arpBar(p, 44, N.F3, N.C4, N.F4, N.C4, 1.06);
  p.push(
    makeNote(44.0, 3.6, N.A4, 0.18, 'melody'),
    makeNote(44.0, 3.1, N.F4, 0.076, 'harmony', 0.04),
    makeNote(45.5, 1.2, N.F5, 0.056, 'sparkle', 0.32),
    makeNote(46.25, 1.4, N.C5, 0.054, 'sparkle', 0.24)
  );

  // Mesure 13 (Sib)
  arpBar(p, 48, N.Bb2, N.F3, N.D4, N.F3, 1.1);
  p.push(
    makeNote(48.0, 1.0, N.Bb4, 0.172, 'melody'),
    makeNote(48.0, 1.1, N.G4, 0.068, 'harmony', 0.04),
    makeNote(49.0, 0.96, N.Bb4, 0.146, 'melody'),
    makeNote(50.0, 1.45, N.Bb4, 0.174, 'melody'),
    makeNote(50.0, 1.4, N.F4, 0.068, 'harmony', 0.02),
    makeNote(51.5, 0.54, N.Bb4, 0.138, 'melody')
  );

  // Mesure 14 (Fa)
  arpBar(p, 52, N.F3, N.C4, N.F4, N.C4, 1.06);
  p.push(
    makeNote(52.0, 1.0, N.Bb4, 0.168, 'melody'),
    makeNote(53.0, 1.0, N.A4, 0.164, 'melody'),
    makeNote(53.0, 1.0, N.F4, 0.068, 'harmony', 0.04),
    makeNote(54.0, 0.98, N.A4, 0.156, 'melody'),
    makeNote(55.0, 0.52, N.A4, 0.134, 'melody'),
    makeNote(55.5, 0.52, N.A4, 0.142, 'melody')
  );

  // Mesure 15 (Do7) : « Et bon-ne an-née grand-mère »
  p.push(
    makeNote(56.0, 2.2, N.C3, 0.125, 'bass', -0.32),
    makeNote(56.0, 1.0, N.C5, 0.184, 'melody'),
    makeNote(56.0, 1.0, N.E4, 0.072, 'harmony', 0.02),
    makeNote(57.0, 1.0, N.C5, 0.174, 'melody'),
    makeNote(57.0, 1.4, N.G3, 0.074, 'harmony', -0.18),
    makeNote(58.0, 1.0, N.Bb4, 0.172, 'melody'),
    makeNote(58.0, 1.4, N.E4, 0.07, 'harmony', -0.04),
    makeNote(59.0, 1.05, N.G4, 0.164, 'melody'),
    makeNote(59.0, 1.2, N.Bb3, 0.068, 'harmony', -0.16)
  );

  // Mesure 16 (Fa) : accord arpégé majestueux et scintillant
  p.push(
    makeNote(60.0, 4.0, N.F3, 0.132, 'bass', -0.34),
    makeNote(60.08, 3.6, N.C4, 0.076, 'harmony', -0.16),
    makeNote(60.16, 3.5, N.F4, 0.178, 'melody', 0.06),
    makeNote(60.26, 3.3, N.A4, 0.095, 'harmony', 0.14),
    makeNote(60.38, 3.1, N.C5, 0.082, 'sparkle', 0.24),
    makeNote(60.52, 3.0, N.F5, 0.072, 'sparkle', 0.34),
    makeNote(62.2, 1.8, N.A5, 0.048, 'sparkle', 0.38)
  );

  // === COUPLET TENDRE (Mesures 17 à 32) : toucher intimiste et romantique ===
  // Mesure 17 (Fa)
  arpBar(p, 64, N.F3, N.C4, N.A3, N.C4, 0.88);
  p.push(
    makeNote(64.0, 1.0, N.C4, 0.138, 'melody'),
    makeNote(65.0, 1.0, N.A4, 0.156, 'melody'),
    makeNote(66.0, 1.0, N.G4, 0.15, 'melody'),
    makeNote(67.0, 1.0, N.F4, 0.146, 'melody')
  );

  // Mesure 18 (Fa)
  arpBar(p, 68, N.F3, N.C4, N.F4, N.A3, 0.84);
  p.push(
    makeNote(68.0, 2.8, N.C4, 0.144, 'melody'),
    makeNote(70.0, 1.2, N.A4, 0.042, 'sparkle', 0.28),
    makeNote(71.0, 0.5, N.C4, 0.126, 'melody'),
    makeNote(71.5, 0.5, N.C4, 0.13, 'melody')
  );

  // Mesure 19 (Fa)
  arpBar(p, 72, N.F3, N.C4, N.A3, N.C4, 0.88);
  p.push(
    makeNote(72.0, 1.0, N.C4, 0.138, 'melody'),
    makeNote(73.0, 1.0, N.A4, 0.158, 'melody'),
    makeNote(74.0, 1.0, N.G4, 0.15, 'melody'),
    makeNote(75.0, 1.0, N.F4, 0.146, 'melody')
  );

  // Mesure 20 (Sib)
  arpBar(p, 76, N.Bb2, N.F3, N.D4, N.F3, 0.92);
  p.push(
    makeNote(76.0, 3.6, N.D4, 0.154, 'melody'),
    makeNote(78.0, 1.3, N.Bb4, 0.046, 'sparkle', 0.3)
  );

  // Mesure 21 (Sib)
  arpBar(p, 80, N.Bb2, N.F3, N.D4, N.F3, 0.94);
  p.push(
    makeNote(80.0, 1.0, N.D4, 0.142, 'melody'),
    makeNote(81.0, 1.0, N.Bb4, 0.164, 'melody'),
    makeNote(82.0, 1.0, N.A4, 0.156, 'melody'),
    makeNote(83.0, 1.0, N.G4, 0.15, 'melody')
  );

  // Mesure 22 (Do7)
  arpBar(p, 84, N.C3, N.G3, N.E4, N.Bb3, 0.92);
  p.push(
    makeNote(84.0, 3.6, N.E4, 0.156, 'melody'),
    makeNote(86.0, 1.3, N.C5, 0.048, 'sparkle', 0.3)
  );

  // Mesure 23 (Do7)
  arpBar(p, 88, N.C3, N.G3, N.E4, N.G3, 0.96);
  p.push(
    makeNote(88.0, 1.0, N.C5, 0.172, 'melody'),
    makeNote(89.0, 1.0, N.C5, 0.162, 'melody'),
    makeNote(90.0, 1.0, N.Bb4, 0.16, 'melody'),
    makeNote(91.0, 1.0, N.G4, 0.15, 'melody')
  );

  // Mesure 24 (Fa)
  arpBar(p, 92, N.F3, N.C4, N.F4, N.C4, 0.9);
  p.push(
    makeNote(92.0, 3.5, N.A4, 0.164, 'melody'),
    makeNote(94.0, 1.3, N.F5, 0.052, 'sparkle', 0.34)
  );

  // Mesure 25 (Fa)
  arpBar(p, 96, N.F3, N.C4, N.A3, N.C4, 0.9);
  p.push(
    makeNote(96.0, 1.0, N.C4, 0.14, 'melody'),
    makeNote(97.0, 1.0, N.A4, 0.16, 'melody'),
    makeNote(98.0, 1.0, N.G4, 0.152, 'melody'),
    makeNote(99.0, 1.0, N.F4, 0.148, 'melody')
  );

  // Mesure 26 (Fa)
  arpBar(p, 100, N.F3, N.C4, N.F4, N.A3, 0.88);
  p.push(
    makeNote(100.0, 3.4, N.C4, 0.148, 'melody'),
    makeNote(102.0, 1.3, N.A4, 0.046, 'sparkle', 0.28)
  );

  // Mesure 27 (Fa)
  arpBar(p, 104, N.F3, N.C4, N.A3, N.C4, 0.92);
  p.push(
    makeNote(104.0, 1.0, N.C4, 0.142, 'melody'),
    makeNote(105.0, 1.0, N.A4, 0.162, 'melody'),
    makeNote(106.0, 1.0, N.G4, 0.154, 'melody'),
    makeNote(107.0, 1.0, N.F4, 0.148, 'melody')
  );

  // Mesure 28 (Sib)
  arpBar(p, 108, N.Bb2, N.F3, N.D4, N.F3, 0.96);
  p.push(
    makeNote(108.0, 2.8, N.D4, 0.156, 'melody'),
    makeNote(111.0, 1.0, N.D4, 0.146, 'melody')
  );

  // Mesure 29 (Sib)
  arpBar(p, 112, N.Bb2, N.F3, N.D4, N.F3, 1.0);
  p.push(
    makeNote(112.0, 1.0, N.D4, 0.148, 'melody'),
    makeNote(113.0, 1.0, N.Bb4, 0.168, 'melody'),
    makeNote(114.0, 1.0, N.A4, 0.16, 'melody'),
    makeNote(115.0, 1.0, N.G4, 0.154, 'melody')
  );

  // Mesure 30 (Do7)
  arpBar(p, 116, N.C3, N.G3, N.E4, N.G3, 1.04);
  p.push(
    makeNote(116.0, 1.0, N.C5, 0.174, 'melody'),
    makeNote(117.0, 1.0, N.C5, 0.168, 'melody'),
    makeNote(118.0, 1.48, N.C5, 0.176, 'melody'),
    makeNote(119.5, 0.52, N.C5, 0.152, 'melody')
  );

  // Mesure 31 (Do7)
  arpBar(p, 120, N.C3, N.G3, N.E4, N.Bb3, 1.04);
  p.push(
    makeNote(120.0, 1.0, N.D5, 0.18, 'melody'),
    makeNote(121.0, 1.0, N.C5, 0.172, 'melody'),
    makeNote(122.0, 1.0, N.Bb4, 0.165, 'melody'),
    makeNote(123.0, 1.0, N.G4, 0.158, 'melody')
  );

  // Mesure 32 (Fa) -> douce montée qui ramène avec grâce au grand refrain
  p.push(
    makeNote(124.0, 3.6, N.F3, 0.12, 'bass', -0.32),
    makeNote(124.0, 1.9, N.F4, 0.166, 'melody'),
    makeNote(125.0, 1.8, N.C4, 0.068, 'harmony', -0.14),
    makeNote(126.0, 1.8, N.C5, 0.162, 'melody'),
    makeNote(126.5, 1.0, N.F5, 0.056, 'sparkle', 0.28),
    makeNote(127.0, 1.0, N.G5, 0.052, 'sparkle', 0.34)
  );

  p.sort((a, b) => a.start - b.start);
  return p;
})();

const VIVE_LE_VENT_DURATION = 130.5 * BEAT;

// Version boîte à musique céleste pour l'ouverture du manuscrit secret
const MANUSCRIPT_BEAT = 0.58;
const mNote = (beat: number, durBeats: number, freq: number, gain: number, pan = 0.2): PianoNote => ({
  start: beat * MANUSCRIPT_BEAT,
  duration: durBeats * MANUSCRIPT_BEAT * 1.25,
  freq,
  gain,
  kind: 'sparkle',
  pan,
});

const MANUSCRIPT_MELODY: PianoNote[] = [
  mNote(0, 1, N.A5, 0.14, 0.18),
  mNote(0, 3.6, N.F4, 0.072, -0.22),
  mNote(1, 1, N.A5, 0.125, 0.2),
  mNote(2, 2, N.A5, 0.145, 0.22),
  mNote(4, 1, N.A5, 0.135, 0.18),
  mNote(4, 3.6, N.F4, 0.07, -0.22),
  mNote(5, 1, N.A5, 0.125, 0.2),
  mNote(6, 2, N.A5, 0.145, 0.22),
  mNote(8, 1, N.A5, 0.135, 0.18),
  mNote(9, 1, N.C6, 0.148, 0.3),
  mNote(10, 1.5, N.F5, 0.132, 0.12),
  mNote(11.5, 0.5, N.G5, 0.128, 0.16),
  mNote(12, 3.6, N.A5, 0.145, 0.22),

  mNote(16, 1, N.Bb5, 0.14, 0.26),
  mNote(16, 3.6, N.D4, 0.068, -0.2),
  mNote(17, 1, N.Bb5, 0.128, 0.26),
  mNote(18, 1.5, N.Bb5, 0.14, 0.26),
  mNote(19.5, 0.5, N.Bb5, 0.12, 0.26),
  mNote(20, 1, N.Bb5, 0.135, 0.22),
  mNote(20, 3.6, N.F4, 0.068, -0.2),
  mNote(21, 1, N.A5, 0.132, 0.18),
  mNote(22, 1, N.A5, 0.128, 0.18),
  mNote(23, 1, N.A5, 0.122, 0.18),
  mNote(24, 1, N.C6, 0.148, 0.32),
  mNote(24, 3.6, N.E4, 0.066, -0.2),
  mNote(25, 1, N.C6, 0.138, 0.32),
  mNote(26, 1, N.Bb5, 0.135, 0.24),
  mNote(27, 1, N.G5, 0.13, 0.16),
  mNote(28, 4.4, N.F5, 0.15, 0.18),
  mNote(28, 4.4, N.F4, 0.08, -0.22),
  mNote(28.3, 4.0, N.A4, 0.072, 0.04),
];

const ENVELOPE_ARPEGGIO: PianoNote[] = [
  { freq: N.F3, start: 0.0, duration: 2.8, gain: 0.14, kind: 'bass', pan: -0.32 },
  { freq: N.C4, start: 0.1, duration: 2.5, gain: 0.115, kind: 'harmony', pan: -0.14 },
  { freq: N.F4, start: 0.2, duration: 2.4, gain: 0.135, kind: 'melody', pan: 0.0 },
  { freq: N.A4, start: 0.3, duration: 2.4, gain: 0.145, kind: 'melody', pan: 0.12 },
  { freq: N.C5, start: 0.4, duration: 2.5, gain: 0.13, kind: 'sparkle', pan: 0.24 },
  { freq: N.F5, start: 0.52, duration: 2.9, gain: 0.115, kind: 'sparkle', pan: 0.34 },
];

// Gamme pentatonique déterministe de Noël en Fa majeur (zéro Math.random)
const CHIME_SCALE = [N.F4, N.A4, N.C5, N.D5, N.F5, N.G5, N.A5, N.C6];

class PureAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFilter: BiquadFilterNode | null = null;
  private feedbackGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private activeVoices = 0;
  private chimeIndex = 0;
  private schedulerTimer: number | null = null;
  private scheduledTimers: Set<number> = new Set();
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
      this.masterGain.gain.value = 0.92;
      this.masterGain.connect(this.ctx.destination);

      // Bus dédié à la mélodie « Vive le vent »
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = this.ambientEnabled ? 1.0 : 0.0001;
      this.ambientGain.connect(this.masterGain);

      // Résonance de salle de concert douce et lumineuse (délai passe-bas soyeux)
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.34;

      this.delayFilter = this.ctx.createBiquadFilter();
      this.delayFilter.type = 'lowpass';
      this.delayFilter.frequency.value = 2350;
      this.delayFilter.Q.value = 0.45;

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.24;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.27;

      this.delayNode.connect(this.delayFilter);
      this.delayFilter.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      this.delayFilter.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);

      this.ambientGain.connect(this.delayNode);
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

  private createPanNode(pan: number): AudioNode | null {
    const ctx = this.ctx;
    if (!ctx || typeof ctx.createStereoPanner !== 'function') return null;
    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-0.8, Math.min(0.8, pan));
    return panner;
  }

  private playSineVoice(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    attack: number,
    pan: number,
    destination: AudioNode,
    sendToDelay: boolean
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.delayNode) return;
    if (this.activeVoices >= MAX_VOICES) return;

    this.activeVoices += 1;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    // Double courbe naturelle : légère retombée du marteau puis extinction veloutée
    const bodyTime = Math.min(startTime + duration * 0.26, startTime + 0.28);
    if (duration > 0.42 && bodyTime > startTime + attack + 0.02) {
      env.gain.exponentialRampToValueAtTime(Math.max(0.0002, peakGain * 0.56), bodyTime);
    }
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const panner = this.createPanNode(pan);
    osc.connect(env);
    if (panner) {
      env.connect(panner);
      panner.connect(destination);
      if (sendToDelay) {
        panner.connect(this.delayNode);
      }
    } else {
      env.connect(destination);
      if (sendToDelay) {
        env.connect(this.delayNode);
      }
    }

    const stopAt = startTime + duration + 0.05;
    osc.onended = () => {
      try {
        osc.disconnect();
        env.disconnect();
        panner?.disconnect();
      } catch {
        // Nœud déjà débranché
      }
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    };

    osc.start(startTime);
    osc.stop(stopAt);
  }

  private playPianoTone(
    note: PianoNote,
    startTime: number,
    scale: number,
    destination: AudioNode,
    sendToDelay: boolean
  ): void {
    const g = note.gain * scale;
    const { freq, duration, kind, pan } = note;

    if (kind === 'bass') {
      // Basse boisée et chaude, audible même sur petits haut-parleurs
      this.playSineVoice(freq, startTime, duration, g, 0.016, pan, destination, sendToDelay);
      if (this.activeVoices <= MAX_VOICES - 2) {
        this.playSineVoice(freq * 2, startTime, duration * 0.48, g * 0.28, 0.012, pan, destination, false);
      }
      return;
    }

    if (kind === 'harmony') {
      // Voix d'accompagnement feutrée
      this.playSineVoice(freq, startTime, duration, g, 0.02, pan, destination, sendToDelay);
      if (this.activeVoices <= MAX_VOICES - 3) {
        this.playSineVoice(freq * 2, startTime, duration * 0.4, g * 0.16, 0.014, pan, destination, false);
      }
      return;
    }

    if (kind === 'sparkle') {
      // Scintillement cristallin de Noël façon célesta / boîte à musique
      this.playSineVoice(freq, startTime, duration * 1.15, g, 0.009, pan, destination, sendToDelay);
      if (this.activeVoices <= MAX_VOICES - 2) {
        this.playSineVoice(freq * 2, startTime, duration * 0.34, g * 0.22, 0.006, pan, destination, false);
      }
      return;
    }

    // Mélodie principale : vrai timbre de grand piano de concert
    this.playSineVoice(freq, startTime, duration, g, 0.011, pan, destination, sendToDelay);

    // 2e harmonique (brillance du marteau, déclin plus rapide que la fondamentale)
    if (this.activeVoices <= MAX_VOICES - 2) {
      this.playSineVoice(freq * 2, startTime, duration * 0.44, g * 0.3, 0.008, pan, destination, sendToDelay);
    }
    // 3e harmonique (chaleur boisée)
    if (this.activeVoices <= MAX_VOICES - 4) {
      this.playSineVoice(freq * 3, startTime, duration * 0.22, g * 0.11, 0.006, pan, destination, false);
    }
    // Léger unisson désaccordé sur notes tenues pour le velouté d'une vraie corde de piano
    if (duration >= 0.72 && this.activeVoices <= MAX_VOICES - 5) {
      this.playSineVoice(
        freq * 1.0018,
        startTime + 0.006,
        duration * 0.88,
        g * 0.24,
        0.02,
        pan + 0.08,
        destination,
        false
      );
    }
  }

  private playNoteList(notes: PianoNote[], scale = 1.0): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const base = ctx.currentTime + LOOKAHEAD_SEC;
    for (const note of notes) {
      this.playPianoTone(note, base + note.start, scale, this.masterGain, true);
    }
  }

  private scheduleAmbientWindow(): void {
    if (!this.ambientEnabled || !this.ctx || !this.ambientGain || this.ctx.state !== 'running') {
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
      this.cycleNumber * VIVE_LE_VENT_DURATION +
      VIVE_LE_VENT_LOOP[this.nextNoteIndex].start;
    if (currentNoteTime < now - 0.5) {
      this.loopOriginTime = now + LOOKAHEAD_SEC;
      this.nextNoteIndex = 0;
      this.cycleNumber = 0;
    }

    let guard = 0;
    while (guard < 28) {
      const note = VIVE_LE_VENT_LOOP[this.nextNoteIndex];
      const scheduledAt =
        this.loopOriginTime + this.cycleNumber * VIVE_LE_VENT_DURATION + note.start;
      if (scheduledAt > horizon) break;

      if (scheduledAt >= now - 0.02) {
        this.playPianoTone(note, Math.max(scheduledAt, now + 0.008), 1.0, this.ambientGain, false);
      }

      this.nextNoteIndex += 1;
      if (this.nextNoteIndex >= VIVE_LE_VENT_LOOP.length) {
        this.nextNoteIndex = 0;
        this.cycleNumber += 1;
      }
      guard += 1;
    }
  }

  private startAmbientLoop(): void {
    if (!this.ambientEnabled) return;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.ambientGain) return;

    this.ambientGain.gain.cancelScheduledValues(ctx.currentTime);
    this.ambientGain.gain.setTargetAtTime(1.0, ctx.currentTime, 0.06);

    this.ambientStarted = true;
    this.loopOriginTime = ctx.currentTime + LOOKAHEAD_SEC + 0.04;
    this.nextNoteIndex = 0;
    this.cycleNumber = 0;

    this.scheduleAmbientWindow();
    this.schedulerTimer = window.setInterval(() => {
      this.scheduleAmbientWindow();
    }, SCHEDULER_INTERVAL_MS);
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
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.ambientStarted = false;
    if (!enabled) {
      this.clearScheduledMelodies();
      if (this.ctx && this.ambientGain) {
        this.ambientGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.ambientGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
      }
      return;
    }

    this.startAmbientLoop();
  }

  public isAmbientEnabled(): boolean {
    return this.ambientEnabled;
  }

  public setAmbientDuck(ducked: boolean): void {
    if (!this.ctx || !this.ambientGain) return;
    const target = !this.ambientEnabled ? 0.0001 : ducked ? 0.22 : 1.0;
    this.ambientGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.ambientGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.16);
  }

  public playEnvelopeOpen(): void {
    this.playNoteList(ENVELOPE_ARPEGGIO, 1.0);
  }

  public playManuscriptMelody(): void {
    this.setAmbientDuck(true);
    this.playNoteList(MANUSCRIPT_MELODY, 0.94);
    const restoreMs = Math.ceil((32.5 * MANUSCRIPT_BEAT + 1.2) * 1000);
    const restoreId = window.setTimeout(() => {
      this.scheduledTimers.delete(restoreId);
      this.setAmbientDuck(false);
    }, restoreMs);
    this.scheduledTimers.add(restoreId);
  }

  public playFireworkChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const base = ctx.currentTime + LOOKAHEAD_SEC;
    const f1 = CHIME_SCALE[this.chimeIndex % CHIME_SCALE.length];
    const f2 = CHIME_SCALE[(this.chimeIndex + 2) % CHIME_SCALE.length];
    this.chimeIndex = (this.chimeIndex + 1) % CHIME_SCALE.length;

    this.playSineVoice(f1, base, 1.7, 0.115, 0.012, 0.18, this.masterGain, true);
    this.playSineVoice(f2, base + 0.08, 1.5, 0.078, 0.012, -0.18, this.masterGain, true);
  }

  public playLanternNote(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const base = ctx.currentTime + LOOKAHEAD_SEC;
    this.playPianoTone(
      { freq: N.F4, start: 0, duration: 1.8, gain: 0.11, kind: 'melody', pan: -0.06 },
      base,
      1.0,
      this.masterGain,
      true
    );
    this.playPianoTone(
      { freq: N.A4, start: 0.12, duration: 1.9, gain: 0.105, kind: 'melody', pan: 0.1 },
      base + 0.12,
      1.0,
      this.masterGain,
      true
    );
    this.playPianoTone(
      { freq: N.C5, start: 0.24, duration: 2.2, gain: 0.105, kind: 'sparkle', pan: 0.24 },
      base + 0.24,
      1.0,
      this.masterGain,
      true
    );
  }

  public dispose(): void {
    this.ambientEnabled = false;
    this.ambientStarted = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.clearScheduledMelodies();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const audioEngine = new PureAudioEngine();
