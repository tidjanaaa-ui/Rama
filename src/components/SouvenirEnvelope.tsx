import { useState } from 'react';

interface SouvenirEnvelopeProps {
  imageSrc: string;
  imageAlt: string;
  onOpen?: () => void;
}

export function SouvenirEnvelope({
  imageSrc,
  imageAlt,
  onOpen,
}: SouvenirEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    onOpen?.();
  };

  return (
    <div className="mt-12 mb-6 flex flex-col items-center">
      <div
        className={`relative w-full max-w-[286px] sm:max-w-[318px] flex flex-col items-center transition-all duration-700 ease-out ${
          isOpen ? 'pt-[218px] sm:pt-[236px]' : 'pt-4'
        }`}
      >
        <div className="envelope-perspective relative w-full h-[186px] sm:h-[204px]">
          {/* Ombre réaliste multicouche posée sur le parchemin */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-[90%] h-7 rounded-full bg-[#3A2514]/38 blur-lg"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[96%] h-3 rounded-full bg-[#2C1A0C]/22 blur-[3px]"
          />

          {/* Corps principal de l'enveloppe en papier coton artisanal épais */}
          <div
            className="relative w-full h-full rounded-[3px] overflow-visible"
            style={{
              background:
                'linear-gradient(165deg, #FBF6EC 0%, #EFE5D2 52%, #E2D2B6 100%)',
              boxShadow:
                '0 18px 34px rgba(58,36,18,0.28), 0 3px 6px rgba(58,36,18,0.18), inset 0 1px 0 rgba(255,255,255,0.85), inset 0 0 0 1px rgba(132,96,52,0.32)',
            }}
          >
            {/* Doublure intérieure raffinée bordeaux et filet or */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] top-[3px] bottom-[30%] rounded-t-[2px] overflow-hidden z-[2]"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 25%, #6A2531 0%, #4A1822 72%, #310E16 100%)',
                boxShadow: 'inset 0 8px 20px rgba(0,0,0,0.42)',
              }}
            >
              <div
                className="w-full h-full opacity-20"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, #E4C47C 0px, #E4C47C 0.8px, transparent 0.8px, transparent 12px), repeating-linear-gradient(-45deg, #E4C47C 0px, #E4C47C 0.8px, transparent 0.8px, transparent 12px)',
                }}
              />
            </div>

            {/* Ombre de profondeur à l'intérieur de la pochette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[3px] top-0 h-14 z-[3] bg-gradient-to-b from-black/28 to-transparent"
            />

            {/* Photo souvenir sur carton crème épais qui glisse hors de l'enveloppe */}
            <figure
              className={`absolute left-1/2 -translate-x-1/2 bottom-[14px] w-[164px] sm:w-[180px] p-2 rounded-[2px] bg-[#FFFDFA] border border-[#9E794B]/32 shadow-[0_16px_34px_rgba(38,24,12,0.36),0_2px_6px_rgba(38,24,12,0.2)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? 'translate-y-[-154px] sm:translate-y-[-168px] opacity-100 z-20 rotate-[-1.2deg]'
                  : 'translate-y-0 opacity-0 scale-95 z-[5] pointer-events-none'
              }`}
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[1px] bg-[#2D1F14] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_28%] contrast-[1.03]"
                />
              </div>
            </figure>

            {/* Plis avant en papier coton avec vraies ombres portées entre chaque rabat */}
            <svg
              aria-hidden="true"
              viewBox="0 0 318 204"
              className="pointer-events-none absolute inset-0 w-full h-full rounded-[3px] z-10"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="leftFoldGrad" x1="0%" y1="0%" x2="100%" y2="85%">
                  <stop offset="0%" stopColor="#F8F2E6" />
                  <stop offset="72%" stopColor="#EBE0CC" />
                  <stop offset="100%" stopColor="#DFD0B6" />
                </linearGradient>
                <linearGradient id="rightFoldGrad" x1="100%" y1="0%" x2="0%" y2="85%">
                  <stop offset="0%" stopColor="#F3EBDC" />
                  <stop offset="72%" stopColor="#E5D8C0" />
                  <stop offset="100%" stopColor="#D7C5A7" />
                </linearGradient>
                <linearGradient id="bottomFoldGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FBF6EC" />
                  <stop offset="55%" stopColor="#EFE4CE" />
                  <stop offset="100%" stopColor="#DFCFAF" />
                </linearGradient>
                <filter id="foldShadow" x="-10%" y="-15%" width="120%" height="130%">
                  <feDropShadow dx="0" dy="-2" stdDeviation="3" floodColor="#462E18" floodOpacity="0.18" />
                </filter>
              </defs>

              {/* Rabat latéral gauche */}
              <polygon points="0,0 162,108 0,204" fill="url(#leftFoldGrad)" />
              <line x1="0" y1="0" x2="162" y2="108" stroke="rgba(255,255,255,0.62)" strokeWidth="0.9" />
              <line x1="0" y1="204" x2="162" y2="108" stroke="rgba(128,94,52,0.22)" strokeWidth="0.8" />

              {/* Rabat latéral droit */}
              <polygon points="318,0 156,108 318,204" fill="url(#rightFoldGrad)" />
              <line x1="318" y1="0" x2="156" y2="108" stroke="rgba(255,255,255,0.52)" strokeWidth="0.9" />
              <line x1="318" y1="204" x2="156" y2="108" stroke="rgba(128,94,52,0.25)" strokeWidth="0.8" />

              {/* Rabat inférieur avec ombre douce portée sur les plis latéraux */}
              <g filter="url(#foldShadow)">
                <path
                  d="M0,204 L147,96 Q159,87 171,96 L318,204 Z"
                  fill="url(#bottomFoldGrad)"
                />
              </g>
              <path
                d="M0,204 L147,96 Q159,87 171,96 L318,204"
                fill="none"
                stroke="rgba(255,255,255,0.72)"
                strokeWidth="1"
              />
            </svg>

            {/* Grain fin papier coton par dessus les plis */}
            <div
              aria-hidden="true"
              className="parchment-grain pointer-events-none absolute inset-0 z-[12] opacity-80"
            />

            {/* Rabat supérieur 3D réaliste */}
            <div
              className={`envelope-flap absolute inset-x-0 top-0 h-[58%] ${
                isOpen ? 'envelope-flap-open z-[4]' : 'z-20'
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 318 118"
                className="w-full h-full drop-shadow-[0_10px_16px_rgba(46,28,12,0.26)]"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="realTopFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FFFDF8" />
                    <stop offset="52%" stopColor="#F4EBD9" />
                    <stop offset="100%" stopColor="#E1D0B2" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,0 L318,0 L170,111 Q159,119 148,111 Z"
                  fill="url(#realTopFlap)"
                  stroke="rgba(132,96,52,0.28)"
                  strokeWidth="0.9"
                />
                {/* Reflet de bord biseauté */}
                <path
                  d="M6,2 L149,108 Q159,115 169,108 L312,2"
                  fill="none"
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="0.9"
                />
              </svg>

              {/* Sceau réaliste en cire d'or fondue */}
              <button
                type="button"
                onClick={handleOpen}
                aria-label="Ouvrir l’enveloppe"
                className={`absolute left-1/2 -translate-x-1/2 bottom-[-14px] w-12 h-12 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F2D3A] ${
                  isOpen ? 'opacity-0 scale-75 pointer-events-none' : ''
                }`}
              >
                <span
                  className="gold-wax-seal relative w-full h-full flex items-center justify-center"
                  style={{
                    borderRadius: '47% 53% 44% 56% / 54% 46% 52% 48%',
                    boxShadow:
                      'inset 0 2px 5px rgba(255,248,218,0.72), inset 0 -5px 9px rgba(68,42,10,0.68), 0 8px 16px rgba(42,26,10,0.44), 0 2px 4px rgba(0,0,0,0.3)',
                  }}
                >
                  <span className="w-[74%] h-[74%] rounded-full border border-[#5D4018]/50 bg-[radial-gradient(circle_at_35%_30%,rgba(255,244,202,0.32),rgba(110,74,24,0.28))] flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full border border-[#4A3321]/45 bg-[#D4AE5E]/35" />
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Action discrète */}
        <div className="mt-7">
          {!isOpen ? (
            <button
              type="button"
              onClick={handleOpen}
              className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#5A3D22] hover:text-[#7F2D3A] underline underline-offset-4 decoration-[#8E6533]/45 transition-colors cursor-pointer"
            >
              Ouvrir l’enveloppe
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-[#6E4E2D] hover:text-[#3F2916] underline underline-offset-4 decoration-[#8E6533]/35 transition-colors cursor-pointer"
            >
              Refermer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
