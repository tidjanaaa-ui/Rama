import { RECIPIENT } from '../data/content';

interface Envelope3DProps {
  isOpening: boolean;
  onOpen: () => void;
}

export function Envelope3D({ isOpening, onOpen }: Envelope3DProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-9">
      <div className="envelope-perspective relative w-[310px] sm:w-[430px] h-[214px] sm:h-[282px]">
        {/* Ombre douce portée sous l'enveloppe */}
        <div
          aria-hidden="true"
          className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-[92%] h-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.58)_0%,rgba(0,0,0,0.22)_48%,transparent_76%)]"
        />

        {/* Corps principal papier coton ivoire */}
        <div className="relative w-full h-full rounded-[6px] cotton-paper overflow-visible">
          {/* Bordure fine intérieure or ancien */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[10px] rounded-[3px] border border-[#C9A45C]/30"
          />

          {/* Lettre glissée dorée qui remonte lors de l'ouverture */}
          <div
            aria-hidden="true"
            className={`envelope-letter-rise parchment-sheet absolute left-[6%] right-[6%] top-[10%] bottom-[12%] rounded-[3px] border border-[#8E6533]/55 flex flex-col items-center justify-center px-6 text-center shadow-lg ${
              isOpening ? 'envelope-letter-risen' : 'opacity-0'
            }`}
          >
            <span className="font-script text-4xl sm:text-[44px] text-[#221105] leading-none">
              Ramatoulaye
            </span>
            <span className="mt-2 font-hand font-bold text-sm sm:text-base text-[#4A2712] tracking-wide">
              Pour l’année 2027
            </span>
          </div>

          {/* Plis latéraux et inférieur pour relief 3D réaliste */}
          <svg
            aria-hidden="true"
            viewBox="0 0 430 282"
            className="pointer-events-none absolute inset-0 w-full h-full rounded-[6px]"
            preserveAspectRatio="none"
          >
            <polygon points="0,0 215,152 0,282" fill="rgba(222, 209, 186, 0.28)" />
            <polygon points="430,0 215,152 430,282" fill="rgba(216, 201, 176, 0.34)" />
            <polygon points="0,282 215,134 430,282" fill="rgba(244, 237, 224, 0.92)" />
            <path
              d="M0 282 L215 134 L430 282"
              fill="none"
              stroke="rgba(166, 134, 82, 0.24)"
              strokeWidth="1.2"
            />
          </svg>

          {/* Destinataire épuré sur la face inférieure (aucun texte sous le sceau) */}
          <div className="absolute inset-x-0 bottom-7 sm:bottom-9 flex flex-col items-center justify-center px-6 text-center z-10 pointer-events-none">
            <p className="font-display text-2xl sm:text-[31px] font-semibold tracking-wide text-[#1C1917] leading-tight">
              {RECIPIENT.fullName}
            </p>
          </div>

          {/* Rabat supérieur 3D */}
          <div
            className={`envelope-flap absolute inset-x-0 top-0 h-[56%] z-20 ${
              isOpening ? 'envelope-flap-open' : ''
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 430 158"
              className="w-full h-full drop-shadow-[0_10px_18px_rgba(32,20,8,0.18)]"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="flapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF9" />
                  <stop offset="55%" stopColor="#F5EFE3" />
                  <stop offset="100%" stopColor="#E6DAC4" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 430,0 215,154"
                fill="url(#flapGrad)"
                stroke="rgba(166, 134, 82, 0.3)"
                strokeWidth="1"
              />
            </svg>

            {/* Médaillon réaliste en cire d'or fondue gravé « 2027 » */}
            <button
              type="button"
              onClick={onOpen}
              disabled={isOpening}
              aria-label="Briser le sceau de cire d’or et ouvrir l’enveloppe"
              className={`gold-wax-seal absolute left-1/2 -translate-x-1/2 bottom-[-16px] w-[66px] h-[66px] sm:w-[76px] sm:h-[76px] rounded-full flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C] ${
                isOpening ? 'opacity-0 scale-90 transition-opacity duration-300' : ''
              }`}
              style={{
                borderRadius: '48% 52% 46% 54% / 53% 47% 54% 46%',
              }}
            >
              <span className="flex items-center justify-center w-[76%] h-[76%] rounded-full border border-[#5D4018]/45 bg-gradient-to-br from-[#F2D897]/25 to-[#7D5A21]/25">
                <span className="font-display text-[17px] sm:text-[19px] font-semibold tracking-[0.08em] text-[#3F2A11]">
                  2027
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bouton unique sans aucune légende en dessous */}
      <button
        type="button"
        onClick={onOpen}
        disabled={isOpening}
        className="px-8 py-3.5 rounded-sm bg-[#C9A45C] text-[#0A0D16] font-sans text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase transition-all duration-200 hover:bg-[#E4C47C] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C] disabled:opacity-60"
      >
        Ouvrir l’enveloppe
      </button>
    </div>
  );
}
