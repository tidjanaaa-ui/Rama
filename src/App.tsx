import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ACT_TWO_CONTENT } from './data/content';
import { audioEngine } from './lib/audioEngine';
import { CelestialCanvas } from './components/CelestialCanvas';
import type { CelestialCanvasHandle } from './components/CelestialCanvas';
import { CountdownDisplay } from './components/CountdownDisplay';
import { CorridorWishes } from './components/CorridorWishes';
import { Envelope3D } from './components/Envelope3D';

const loadEditorialSections = () =>
  import('./components/EditorialSections').then((m) => ({ default: m.EditorialSections }));
const loadSecretManuscriptModal = () =>
  import('./components/SecretManuscriptModal').then((m) => ({ default: m.SecretManuscriptModal }));

const EditorialSections = lazy(loadEditorialSections);
const SecretManuscriptModal = lazy(loadSecretManuscriptModal);

type Act = 'arrival' | 'revelation' | 'editorial';

export default function App() {
  const [act, setAct] = useState<Act>('arrival');
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [manuscriptOpen, setManuscriptOpen] = useState(false);

  const canvasRef = useRef<CelestialCanvasHandle | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timerId: number | undefined;

    const prefetch = () => {
      void loadEditorialSections();
      void loadSecretManuscriptModal();
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(prefetch, { timeout: 2200 });
    } else {
      timerId = window.setTimeout(prefetch, 1400);
    }

    return () => {
      if (idleId !== undefined && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) window.clearTimeout(timerId);
      clearTimers();
      audioEngine.dispose();
    };
  }, [clearTimers]);

  // Débloque et lance « Vive le vent » au piano dès le tout premier geste utilisateur
  useEffect(() => {
    const unlock = () => {
      audioEngine.unlockFromGesture();
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Clic ou toucher n'importe où (hors boutons, liens, champs et dialogues)
  useEffect(() => {
    const handleGlobalPointer = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest(
          'button, a, input, textarea, select, [role="dialog"], label'
        )
      ) {
        return;
      }
      canvasRef.current?.burstAt(e.clientX, e.clientY, {
        count: 34,
        withPetals: true,
      });
      audioEngine.playFireworkChime();
    };

    window.addEventListener('pointerdown', handleGlobalPointer);
    return () => window.removeEventListener('pointerdown', handleGlobalPointer);
  }, []);

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      audioEngine.setAmbientMusic(next);
      return next;
    });
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    if (envelopeOpening) return;
    setEnvelopeOpening(true);
    audioEngine.playEnvelopeOpen();
    canvasRef.current?.petalShower(32);

    const t1 = window.setTimeout(() => {
      canvasRef.current?.sideCelebration();
    }, 380);

    const t2 = window.setTimeout(() => {
      setAct('revelation');
      canvasRef.current?.sideCelebration();
    }, 1050);

    timersRef.current.push(t1, t2);
  }, [envelopeOpening]);

  const handleReplayBurst = useCallback(() => {
    audioEngine.playEnvelopeOpen();
    canvasRef.current?.sideCelebration();
  }, []);

  const handleEnterEditorial = useCallback(() => {
    setAct('editorial');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    clearTimers();
    setEnvelopeOpening(false);
    setAct('arrival');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [clearTimers]);

  const handleOpenManuscript = useCallback(() => {
    setManuscriptOpen(true);
    audioEngine.playManuscriptMelody();
    canvasRef.current?.petalShower(34);
  }, []);

  const handleTriggerFireworks = useCallback(() => {
    audioEngine.playFireworkChime();
    canvasRef.current?.sideCelebration();
  }, []);

  const handleLaunchWishScroll = useCallback(() => {
    const el = document.getElementById('voeux');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    canvasRef.current?.launchLantern();
    audioEngine.playLanternNote();
  }, []);

  const handleWishAdded = useCallback((clientX?: number, clientY?: number) => {
    canvasRef.current?.launchLantern(clientX, clientY);
    canvasRef.current?.burstAt(
      clientX ?? window.innerWidth / 2,
      (clientY ?? window.innerHeight * 0.65) - 60,
      { count: 22, withPetals: true, goldHeavy: true }
    );
    audioEngine.playLanternNote();
  }, []);

  const handleGiftOpen = useCallback(() => {
    audioEngine.playEnvelopeOpen();
    canvasRef.current?.sideCelebration();
    canvasRef.current?.petalShower(40);
  }, []);

  const handleScratchRevealed = useCallback(() => {
    audioEngine.playFireworkChime();
    canvasRef.current?.petalShower(24);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-midnight-sky text-[#FBF9F5]">
      {/* Canvas céleste : grande lune, étoiles, nuages, étoiles filantes, feux d'artifice, pétales, lanternes */}
      <CelestialCanvas
        ref={canvasRef}
        showStars={act !== 'editorial'}
        ambientFireworks={act === 'arrival' || act === 'revelation'}
        actMode={act}
      />

      {/* ACTE I : L'ARRIVÉE SOUS LE CIEL DE MINUIT */}
      {act === 'arrival' && (
        <main className="relative z-20 min-h-screen w-full bg-transparent flex flex-col justify-between overflow-hidden">
          <CorridorWishes />

          {/* Bouton discret musique piano nocturne */}
          <div className="fixed top-5 right-5 z-40">
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={musicEnabled ? 'Couper la musique au piano' : 'Activer la musique au piano'}
              title={musicEnabled ? 'Couper la musique' : 'Musique au piano'}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#0C101D]/65 border border-[#C9A45C]/30 text-[#E4C47C] hover:bg-[#C9A45C]/18 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E4C47C]"
            >
              {musicEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>

          {/* Compte à rebours en haut au centre */}
          <header className="relative z-20 pt-10 sm:pt-12 px-6">
            <CountdownDisplay
              targetIso="2027-01-01T00:00:00"
              label="Avant minuit · 1er janvier 2027"
              arrivedText="Bienvenue en 2027, Ramatoulaye"
              variant="midnight"
            />
          </header>

          {/* Enveloppe 3D centrale */}
          <section className="relative z-20 flex-1 flex items-center justify-center px-6 py-10">
            <Envelope3D isOpening={envelopeOpening} onOpen={handleOpenEnvelope} />
          </section>

          <div className="h-8 sm:h-12" aria-hidden="true" />
        </main>
      )}

      {/* ACTE II : LA GRANDE RÉVÉLATION */}
      {act === 'revelation' && (
        <main className="relative z-20 min-h-screen w-full bg-transparent flex items-center justify-center px-6 py-16 overflow-hidden">
          <div className="fixed top-5 right-5 z-40">
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={musicEnabled ? 'Couper la musique au piano' : 'Activer la musique au piano'}
              title={musicEnabled ? 'Couper la musique' : 'Musique au piano'}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#0C101D]/65 border border-[#C9A45C]/30 text-[#E4C47C] hover:bg-[#C9A45C]/18 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E4C47C]"
            >
              {musicEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>

          <section className="relative z-20 max-w-[720px] w-full px-8 sm:px-14 py-14 sm:py-16 rounded-[4px] bg-[#070A12]/88 border border-[#C9A45C]/28 text-center shadow-[0_32px_90px_rgba(0,0,0,0.68)] fade-up-enter">
            <h1 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.12] text-[#FBF9F5] [text-wrap:balance]">
              {ACT_TWO_CONTENT.headline}
            </h1>
            <div className="mx-auto my-7 w-20 h-px bg-[#C9A45C]/50" />
            <p className="max-w-[52ch] mx-auto font-serif text-base sm:text-[18px] leading-[1.82] text-[#FBF9F5]/86">
              {ACT_TWO_CONTENT.message}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleEnterEditorial}
                className="px-7 py-3.5 rounded-sm bg-[#C9A45C] text-[#070A12] font-sans text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#E4C47C] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C]"
              >
                Découvrir ma lettre
              </button>
              <button
                type="button"
                onClick={handleReplayBurst}
                className="px-7 py-3.5 rounded-sm border border-[#C9A45C]/50 text-[#E4C47C] font-sans text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#C9A45C]/12 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C]"
              >
                Rejouer l’explosion
              </button>
            </div>
          </section>
        </main>
      )}

      {/* ACTE III : LA LETTRE ÉDITORIALE & LES SURPRISES */}
      {act === 'editorial' && (
        <Suspense fallback={<div className="min-h-screen w-full bg-[#070A12]" />}>
          <EditorialSections
            musicEnabled={musicEnabled}
            onToggleMusic={toggleMusic}
            onOpenManuscript={handleOpenManuscript}
            onTriggerFireworks={handleTriggerFireworks}
            onLaunchWishScroll={handleLaunchWishScroll}
            onWishAdded={handleWishAdded}
            onReplayEnvelope={handleReplayEnvelope}
            onGiftOpen={handleGiftOpen}
          />
        </Suspense>
      )}

      {/* Parchemin secret en portail sur document.body */}
      {manuscriptOpen && (
        <Suspense fallback={null}>
          <SecretManuscriptModal
            isOpen={manuscriptOpen}
            onClose={() => setManuscriptOpen(false)}
            onScratchRevealed={handleScratchRevealed}
          />
        </Suspense>
      )}
    </div>
  );
}
