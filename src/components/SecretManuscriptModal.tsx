import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, X } from 'lucide-react';
import { SECRET_MANUSCRIPT } from '../data/content';
import { OrnateCorners } from './OrnateCorners';
import { ScratchReveal } from './ScratchReveal';
import { SouvenirEnvelope } from './SouvenirEnvelope';

interface SecretManuscriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScratchRevealed?: () => void;
}

export function SecretManuscriptModal({
  isOpen,
  onClose,
  onScratchRevealed,
}: SecretManuscriptModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Manuscrit secret pour Ramatoulaye Ndiaye"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-[#05070D]/88"
    >
      <article className="parchment-sheet relative w-full max-w-[740px] max-h-[90vh] rounded-[4px] border border-[#8E6533]/55 overflow-hidden fade-up-enter">
        <div
          aria-hidden="true"
          className="parchment-grain pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#7A5529]/38 rounded-[2px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[18px] border border-[#7A5529]/22 rounded-[1px]"
        />
        <OrnateCorners />

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le manuscrit"
          className="absolute top-6 right-6 z-20 w-10 h-10 flex items-center justify-center rounded-full text-[#4A3321]/80 hover:text-[#2F1E10] hover:bg-[#7A5529]/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7F2D3A]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="editorial-scroll relative z-10 max-h-[90vh] overflow-y-auto px-8 sm:px-14 py-12 sm:py-16">
          <div className="space-y-6 font-hand font-bold text-[21px] sm:text-[24px] leading-[1.82] tracking-[0.01em] text-[#221206] [text-shadow:0_1px_0_rgba(255,246,214,0.55)] pt-2">
            {SECRET_MANUSCRIPT.paragraphs.map((para, idx) => (
              <p key={idx} className="text-pretty">
                {para}
              </p>
            ))}

            <div className="pt-6 pb-4 border-t border-b border-[#6E4412]/40 text-center">
              <p className="font-hand font-bold text-[21px] sm:text-[24px] leading-[1.78] text-[#4E1520] [text-shadow:0_1px_0_rgba(255,244,206,0.5)]">
                {SECRET_MANUSCRIPT.refrain}
              </p>
            </div>
          </div>

          <footer className="mt-10 text-right pr-2">
            <p className="font-hand font-bold text-[20px] sm:text-[22px] text-[#351D0A] [text-shadow:0_1px_0_rgba(255,246,214,0.5)]">
              {SECRET_MANUSCRIPT.closing}
            </p>
            <p className="mt-2 font-script text-[42px] sm:text-[50px] text-[#221105] [text-shadow:0_1px_0_rgba(255,246,214,0.55)] leading-none">
              {SECRET_MANUSCRIPT.signature}
            </p>
          </footer>

          {/* Photo souvenir glissée dans sa petite enveloppe 3D */}
          <SouvenirEnvelope
            imageSrc="/assets/aistudio/IMG_20261231_051737_965_82c9eef2.jpg"
            imageAlt="Souvenir précieux de Ramatoulaye"
            onOpen={onScratchRevealed}
          />

          {/* Espace à gratter */}
          <ScratchReveal
            message={SECRET_MANUSCRIPT.scratchMessage}
            onRevealed={onScratchRevealed}
          />

          {/* Flèche pour quitter à la fin du manuscrit */}
          <div className="mt-10 pt-6 border-t border-[#7A5529]/25 flex justify-center">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-sm border border-[#7A5529]/45 text-[#4A2F19] font-sans text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#7A5529]/12 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F2D3A]"
            >
              <ArrowLeft className="w-4 h-4" />
              Quitter
            </button>
          </div>
        </div>
      </article>
    </div>,
    document.body
  );
}
