import { useState } from 'react';
import type { CSSProperties } from 'react';
import { RotateCcw, Smile } from 'lucide-react';
import { RECIPIENT } from '../data/content';

interface LuxuryGiftBoxProps {
  onOpenGift: () => void;
}

const INTERIOR_MOTES = [
  { x: -78, dur: 3.1, delay: 0.0, size: 5, kind: 'gold' as const },
  { x: -48, dur: 2.8, delay: 0.4, size: 4, kind: 'star' as const },
  { x: -22, dur: 3.4, delay: 0.15, size: 6, kind: 'gold' as const },
  { x: 4, dur: 2.9, delay: 0.7, size: 5, kind: 'petal' as const },
  { x: 28, dur: 3.3, delay: 0.3, size: 5, kind: 'star' as const },
  { x: 56, dur: 2.7, delay: 0.85, size: 4, kind: 'gold' as const },
  { x: 80, dur: 3.5, delay: 0.5, size: 6, kind: 'petal' as const },
  { x: -62, dur: 3.6, delay: 1.15, size: 5, kind: 'petal' as const },
  { x: -8, dur: 3.2, delay: 1.0, size: 4, kind: 'gold' as const },
  { x: 18, dur: 3.0, delay: 1.35, size: 5, kind: 'gold' as const },
  { x: 44, dur: 3.4, delay: 1.6, size: 6, kind: 'star' as const },
  { x: -34, dur: 2.9, delay: 1.8, size: 4, kind: 'gold' as const },
];

const RIBBON_VERT_STYLE: CSSProperties = {
  background:
    'linear-gradient(90deg, #8A5E18 0%, #D9B056 18%, #FFF0C4 46%, #CFA044 74%, #7A5214 100%)',
  boxShadow: 'inset 1px 0 0 rgba(255,246,214,0.45), inset -1px 0 0 rgba(62,40,8,0.45), 0 0 8px rgba(0,0,0,0.22)',
};

const RIBBON_HORIZ_STYLE: CSSProperties = {
  background:
    'linear-gradient(180deg, #8A5E18 0%, #D9B056 18%, #FFF0C4 46%, #CFA044 74%, #7A5214 100%)',
  boxShadow: 'inset 0 1px 0 rgba(255,246,214,0.45), inset 0 -1px 0 rgba(62,40,8,0.45), 0 0 8px rgba(0,0,0,0.22)',
};

const VELVET_GRAIN: CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(135deg, rgba(255,235,220,0.03) 0px, rgba(255,235,220,0.03) 1px, transparent 1px, transparent 3px)',
};

export function LuxuryGiftBox({ onOpenGift }: LuxuryGiftBoxProps) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    onOpenGift();
  };

  return (
    <section
      id="le-cadeau"
      className="relative bg-midnight-sky text-[#FBF9F5] py-24 sm:py-32 px-6 overflow-hidden border-t border-[#C9A45C]/18"
    >
      <div className="max-w-[820px] mx-auto text-center">
        <p className="font-sans text-xs tracking-[0.24em] uppercase text-[#C9A45C] mb-3">
          Un dernier geste
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#FBF9F5] [text-wrap:balance]">
          Pour terminer cette page
        </h2>

        <div className="relative mt-10 sm:mt-14 flex flex-col items-center justify-end min-h-[430px] sm:min-h-[470px]">
          {/* Halo ambiant chaud derrière le coffret */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 rounded-full transition-all duration-1000 ${
              opened
                ? 'w-[540px] h-[480px] opacity-100 bg-[radial-gradient(circle,rgba(255,222,146,0.34)_0%,rgba(201,164,92,0.14)_44%,transparent_72%)]'
                : 'w-[360px] h-[300px] opacity-65 bg-[radial-gradient(circle,rgba(201,164,92,0.18)_0%,transparent_72%)]'
            }`}
          />

          {/* Carte chaleureuse dorée qui s'élève au-dessus du coffret ouvert */}
          <div
            className={`parchment-sheet relative z-30 w-full max-w-[460px] px-7 sm:px-10 py-8 sm:py-9 rounded-[4px] text-[#221206] border border-[#8E6533]/65 shadow-[0_28px_72px_rgba(0,0,0,0.68)] overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              opened
                ? 'opacity-100 translate-y-0 scale-100 mb-10 sm:mb-12'
                : 'opacity-0 translate-y-24 scale-75 pointer-events-none absolute bottom-28'
            }`}
          >
            <div
              aria-hidden="true"
              className="parchment-grain pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 border border-[#6E4412]/38 rounded-[2px]"
            />
            <div className="relative z-10">
              <div className="mx-auto mb-3.5 w-12 h-12 rounded-full bg-[#FFF3CC]/75 border border-[#6E4412]/45 flex items-center justify-center text-[#5C1A26] shadow-xs">
                <Smile className="w-6 h-6" strokeWidth={1.8} />
              </div>
              <h3 className="font-display text-3xl sm:text-[38px] font-semibold text-[#221206] leading-tight">
                Joyeuse année 2027
              </h3>
              <div className="mx-auto my-3.5 w-16 h-px bg-[#6E4412]/50" />
              <p className="font-hand font-bold text-[19px] sm:text-[21px] leading-[1.78] text-[#221206] [text-shadow:0_1px_0_rgba(255,246,214,0.45)]">
                Que cette nouvelle année t’enveloppe de paix, de douceur et de sourires vrais. Je te
                souhaite tout le bonheur que ton grand cœur mérite, des journées légères et des
                rêves qui s’accomplissent en beauté.
              </p>
              <p className="mt-4 font-script text-3xl sm:text-[36px] text-[#4E1520] leading-snug">
                Prends vraiment soin de toi, {RECIPIENT.firstName}.
              </p>
              <button
                type="button"
                onClick={() => setOpened(false)}
                className="mt-5 inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#4A2712] hover:text-[#221206] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Refermer le cadeau
              </button>
            </div>
          </div>

          {/* Scène 3D réaliste — dimensions exactes 200 × 136 × 200 (couvercle 216 × 40 × 216) */}
          <div className="relative flex flex-col items-center">
            {/* Faisceaux lumineux dorés jaillissant du coffret ouvert */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[320px] h-[250px] flex items-end justify-center z-10 transition-opacity duration-900 ${
                opened ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span
                className="gift-ray absolute bottom-0 w-24 h-60 -rotate-[24deg] origin-bottom"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,235,176,0) 0%, rgba(255,222,138,0.24) 72%, rgba(255,238,188,0.52) 100%)',
                  clipPath: 'polygon(10% 0%, 90% 0%, 62% 100%, 38% 100%)',
                }}
              />
              <span
                className="gift-ray absolute bottom-0 w-32 h-64 origin-bottom"
                style={{
                  animationDelay: '0.55s',
                  background:
                    'linear-gradient(180deg, rgba(255,235,176,0) 0%, rgba(255,226,148,0.34) 68%, rgba(255,244,204,0.62) 100%)',
                  clipPath: 'polygon(6% 0%, 94% 0%, 66% 100%, 34% 100%)',
                }}
              />
              <span
                className="gift-ray absolute bottom-0 w-24 h-60 rotate-[24deg] origin-bottom"
                style={{
                  animationDelay: '1.1s',
                  background:
                    'linear-gradient(180deg, rgba(255,235,176,0) 0%, rgba(255,222,138,0.24) 72%, rgba(255,238,188,0.52) 100%)',
                  clipPath: 'polygon(10% 0%, 90% 0%, 62% 100%, 38% 100%)',
                }}
              />
            </div>

            {/* Étincelles, étoiles et pétales montant de l'intérieur ouvert */}
            {opened && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[240px] h-[200px] z-20"
              >
                {INTERIOR_MOTES.map((m, idx) => {
                  const style = {
                    '--mote-x': `${m.x}px`,
                    '--mote-dur': `${m.dur}s`,
                    '--mote-delay': `${m.delay}s`,
                    width: m.kind === 'petal' ? `${m.size + 4}px` : `${m.size}px`,
                    height: m.kind === 'petal' ? `${m.size + 1}px` : `${m.size}px`,
                  } as CSSProperties;
                  if (m.kind === 'petal') {
                    return (
                      <span
                        key={idx}
                        style={style}
                        className="gift-mote absolute bottom-0 left-1/2 rounded-[70%_30%_60%_40%/60%_40%_60%_40%] bg-[linear-gradient(135deg,#F3C5CA_0%,#B85B6B_100%)] shadow-[0_0_8px_rgba(233,165,176,0.75)]"
                      />
                    );
                  }
                  if (m.kind === 'star') {
                    return (
                      <span
                        key={idx}
                        style={{
                          ...style,
                          clipPath:
                            'polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%)',
                        }}
                        className="gift-mote absolute bottom-0 left-1/2 bg-[#FFF3C6] shadow-[0_0_12px_rgba(255,224,132,0.95)]"
                      />
                    );
                  }
                  return (
                    <span
                      key={idx}
                      style={style}
                      className="gift-mote absolute bottom-0 left-1/2 rounded-full bg-[#FFE8A8] shadow-[0_0_10px_rgba(255,220,130,0.95)]"
                    />
                  );
                })}
              </div>
            )}

            {/* Ombre portée et léger reflet doré au sol (dégradés sans filtre blur coûteux) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.32)_52%,transparent_78%)] transition-all duration-700 ${
                opened ? 'w-[320px] h-14 opacity-85' : 'w-[290px] h-14 opacity-95'
              }`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full transition-all duration-1000 ${
                opened
                  ? 'w-[240px] h-10 bg-[radial-gradient(ellipse_at_center,rgba(228,196,124,0.28)_0%,transparent_74%)] opacity-100'
                  : 'w-[200px] h-8 bg-[radial-gradient(ellipse_at_center,rgba(201,164,92,0.16)_0%,transparent_72%)] opacity-75'
              }`}
            />

            {/* Conteneur de perspective calibré */}
            <div
              className="relative z-10 pt-14 pb-6 scale-[0.84] sm:scale-100 transition-transform duration-700"
              style={{ perspective: '1100px' }}
            >
              <button
                type="button"
                onClick={handleOpen}
                disabled={opened}
                aria-label={opened ? 'Cadeau ouvert' : 'Ouvrir le cadeau'}
                className={`relative block w-[200px] h-[136px] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#E4C47C] rounded-sm ${
                  opened ? 'cursor-default' : 'cursor-pointer'
                }`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Ensemble coffret 3D (pivot centré exact) */}
                <div
                  className={`relative w-[200px] h-[136px] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    opened ? '' : 'gift-3d-idle hover:scale-[1.035]'
                  }`}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: opened
                      ? 'rotateX(-28deg) rotateY(-24deg) translateY(10px)'
                      : undefined,
                  }}
                >
                  {/* ========== BASE DU COFFRET (200 × 136 × 200) ========== */}

                  {/* Face avant (z = +100) */}
                  <div
                    className="absolute top-0 left-0 w-[200px] h-[136px] overflow-hidden border border-[#E4C47C]/18"
                    style={{
                      transform: 'translateZ(100px)',
                      backfaceVisibility: 'hidden',
                      background:
                        'linear-gradient(155deg, #8A2E3F 0%, #661F2D 52%, #44121C 100%)',
                      boxShadow: 'inset 0 22px 30px rgba(0,0,0,0.38)',
                      ...VELVET_GRAIN,
                    }}
                  >
                    <div
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[30px]"
                      style={RIBBON_VERT_STYLE}
                    />
                  </div>

                  {/* Face arrière (z = -100) */}
                  <div
                    className="absolute top-0 left-0 w-[200px] h-[136px] overflow-hidden border border-[#E4C47C]/12"
                    style={{
                      transform: 'rotateY(180deg) translateZ(100px)',
                      backfaceVisibility: 'hidden',
                      background:
                        'linear-gradient(160deg, #521824 0%, #380F18 100%)',
                      ...VELVET_GRAIN,
                    }}
                  >
                    <div
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[30px]"
                      style={RIBBON_VERT_STYLE}
                    />
                  </div>

                  {/* Face droite (x = +100) */}
                  <div
                    className="absolute top-0 left-0 w-[200px] h-[136px] overflow-hidden border border-[#E4C47C]/20"
                    style={{
                      transform: 'rotateY(90deg) translateZ(100px)',
                      backfaceVisibility: 'hidden',
                      background:
                        'linear-gradient(160deg, #9F394B 0%, #782736 52%, #501823 100%)',
                      boxShadow: 'inset 0 22px 26px rgba(0,0,0,0.28)',
                      ...VELVET_GRAIN,
                    }}
                  >
                    <div
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[30px]"
                      style={RIBBON_VERT_STYLE}
                    />
                  </div>

                  {/* Face gauche (x = -100) */}
                  <div
                    className="absolute top-0 left-0 w-[200px] h-[136px] overflow-hidden border border-[#E4C47C]/12"
                    style={{
                      transform: 'rotateY(-90deg) translateZ(100px)',
                      backfaceVisibility: 'hidden',
                      background:
                        'linear-gradient(160deg, #5A1B27 0%, #40121B 58%, #280910 100%)',
                      boxShadow: 'inset 0 22px 28px rgba(0,0,0,0.42)',
                      ...VELVET_GRAIN,
                    }}
                  >
                    <div
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[30px]"
                      style={RIBBON_VERT_STYLE}
                    />
                  </div>

                  {/* Fond extérieur (y = +68) */}
                  <div
                    className="absolute left-0 top-[-32px] w-[200px] h-[200px]"
                    style={{
                      transform: 'rotateX(-90deg) translateZ(68px)',
                      background: '#22070D',
                    }}
                  />

                  {/* ========== INTÉRIEUR EN SOIE DORÉE LUMINEUSE ========== */}

                  {/* Paroi intérieure arrière (face +Z) */}
                  <div
                    className="absolute top-[2px] left-[2px] w-[196px] h-[132px]"
                    style={{
                      transform: 'translateZ(-98px)',
                      backfaceVisibility: 'hidden',
                      background: opened
                        ? 'linear-gradient(180deg, #F6DDA0 0%, #CF953F 58%, #733F16 100%)'
                        : 'linear-gradient(180deg, #6E331B 0%, #3E151B 100%)',
                      boxShadow: opened ? 'inset 0 0 26px rgba(255,244,204,0.65)' : undefined,
                      transition: 'background 0.8s ease',
                    }}
                  />
                  {/* Paroi intérieure avant (face -Z) */}
                  <div
                    className="absolute top-[2px] left-[2px] w-[196px] h-[132px]"
                    style={{
                      transform: 'rotateY(180deg) translateZ(-98px)',
                      backfaceVisibility: 'hidden',
                      background: opened
                        ? 'linear-gradient(180deg, #E8C57B 0%, #B47B2B 60%, #5B2E12 100%)'
                        : 'linear-gradient(180deg, #5C2819 0%, #341118 100%)',
                      transition: 'background 0.8s ease',
                    }}
                  />
                  {/* Paroi intérieure gauche (face +X) */}
                  <div
                    className="absolute top-[2px] left-[2px] w-[196px] h-[132px]"
                    style={{
                      transform: 'rotateY(90deg) translateZ(-98px)',
                      backfaceVisibility: 'hidden',
                      background: opened
                        ? 'linear-gradient(180deg, #F3D492 0%, #BE8634 62%, #633414 100%)'
                        : 'linear-gradient(180deg, #632C1B 0%, #371319 100%)',
                      transition: 'background 0.8s ease',
                    }}
                  />
                  {/* Paroi intérieure droite (face -X) */}
                  <div
                    className="absolute top-[2px] left-[2px] w-[196px] h-[132px]"
                    style={{
                      transform: 'rotateY(-90deg) translateZ(-98px)',
                      backfaceVisibility: 'hidden',
                      background: opened
                        ? 'linear-gradient(180deg, #EED08B 0%, #B8802F 60%, #5E3012 100%)'
                        : 'linear-gradient(180deg, #5E2919 0%, #351118 100%)',
                      transition: 'background 0.8s ease',
                    }}
                  />

                  {/* Coussin de soie dorée au fond du coffret ouvert */}
                  <div
                    className="absolute left-[2px] top-[-30px] w-[196px] h-[196px]"
                    style={{
                      transform: 'rotateX(90deg) translateZ(16px)',
                      background: opened
                        ? 'radial-gradient(circle at 50% 50%, #FFF9E2 0%, #F7D47A 34%, #C8892D 70%, #6A3713 100%)'
                        : 'linear-gradient(135deg, #4F1A24 0%, #2D0D14 100%)',
                      boxShadow: opened
                        ? 'inset 0 0 38px rgba(255,248,214,0.92), 0 0 42px rgba(247,208,110,0.68)'
                        : 'inset 0 0 28px rgba(0,0,0,0.75)',
                      transition: 'background 0.8s ease, box-shadow 0.8s ease',
                    }}
                  />

                  {/* Rebords supérieurs épais dorés (effet cartonnage d'atelier) */}
                  <div
                    className="pointer-events-none absolute left-0 top-[-32px] w-[200px] h-[200px]"
                    style={{
                      transform: 'rotateX(90deg) translateZ(68px)',
                      border: '6px solid #7C2B3A',
                      boxShadow:
                        'inset 0 0 0 1px rgba(244,212,138,0.72), 0 0 0 1px rgba(228,196,124,0.45)',
                    }}
                  />

                  {/* ========== COUVERCLE 3D PARFAITEMENT AJUSTÉ (216 × 40 × 216) ========== */}
                  <div
                    className="absolute left-[-8px] top-[-8px] w-[216px] h-[40px] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: opened
                        ? 'translate3d(118px, -104px, -78px) rotateX(34deg) rotateY(-22deg) rotateZ(16deg)'
                        : 'translate3d(0px, 0px, 0px) rotateX(0deg)',
                    }}
                  >
                    {/* Dessus du couvercle (y = -20 dans le repère du couvercle, normal vers le haut) */}
                    <div
                      className="absolute left-0 top-[-88px] w-[216px] h-[216px] overflow-hidden border border-[#E4C47C]/30"
                      style={{
                        transform: 'rotateX(90deg) translateZ(20px)',
                        background:
                          'linear-gradient(135deg, #AD4254 0%, #862D3C 48%, #5B1C28 100%)',
                        boxShadow: 'inset 0 0 28px rgba(255,236,214,0.14)',
                        ...VELVET_GRAIN,
                      }}
                    >
                      <div
                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[34px]"
                        style={RIBBON_VERT_STYLE}
                      />
                      <div
                        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[34px]"
                        style={RIBBON_HORIZ_STYLE}
                      />
                    </div>

                    {/* Face avant du couvercle (z = +108) */}
                    <div
                      className="absolute top-0 left-0 w-[216px] h-[40px] overflow-hidden border border-[#E4C47C]/24"
                      style={{
                        transform: 'translateZ(108px)',
                        background:
                          'linear-gradient(180deg, #9F3849 0%, #7C2937 64%, #571B26 100%)',
                        boxShadow: '0 8px 14px rgba(0,0,0,0.34)',
                        ...VELVET_GRAIN,
                      }}
                    >
                      <div
                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[34px]"
                        style={RIBBON_VERT_STYLE}
                      />
                    </div>

                    {/* Face arrière du couvercle (z = -108) */}
                    <div
                      className="absolute top-0 left-0 w-[216px] h-[40px] overflow-hidden border border-[#E4C47C]/14"
                      style={{
                        transform: 'rotateY(180deg) translateZ(108px)',
                        background:
                          'linear-gradient(180deg, #6A212E 0%, #48151F 100%)',
                      }}
                    >
                      <div
                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[34px]"
                        style={RIBBON_VERT_STYLE}
                      />
                    </div>

                    {/* Face droite du couvercle (x = +108) */}
                    <div
                      className="absolute top-0 left-0 w-[216px] h-[40px] overflow-hidden border border-[#E4C47C]/22"
                      style={{
                        transform: 'rotateY(90deg) translateZ(108px)',
                        background:
                          'linear-gradient(180deg, #B34557 0%, #8A3140 68%, #63202B 100%)',
                        boxShadow: '0 8px 14px rgba(0,0,0,0.28)',
                        ...VELVET_GRAIN,
                      }}
                    >
                      <div
                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[34px]"
                        style={RIBBON_VERT_STYLE}
                      />
                    </div>

                    {/* Face gauche du couvercle (x = -108) */}
                    <div
                      className="absolute top-0 left-0 w-[216px] h-[40px] overflow-hidden border border-[#E4C47C]/16"
                      style={{
                        transform: 'rotateY(-90deg) translateZ(108px)',
                        background:
                          'linear-gradient(180deg, #6E2331 0%, #4C1620 72%, #340D15 100%)',
                      }}
                    >
                      <div
                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[34px]"
                        style={RIBBON_VERT_STYLE}
                      />
                    </div>

                    {/* Dessous intérieur du couvercle */}
                    <div
                      className="absolute left-0 top-[-88px] w-[216px] h-[216px]"
                      style={{
                        transform: 'rotateX(-90deg) translateZ(20px)',
                        background:
                          'radial-gradient(circle at 50% 50%, #D9A84F 0%, #8E5623 65%, #4A1C21 100%)',
                      }}
                    />

                    {/* ========== NŒUD 3D EN SATIN OR CHAMPAGNE POSÉ SUR LE COUVERCLE ========== */}
                    <div
                      className="pointer-events-none absolute left-0 top-[-88px] w-[216px] h-[216px]"
                      style={{
                        transform: 'rotateX(90deg) translateZ(21px)',
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      {/* Ombre douce du nœud directement sur le velours */}
                      <div
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-28 rounded-full blur-md opacity-55"
                        style={{
                          background: 'radial-gradient(circle, rgba(20,6,10,0.8) 0%, transparent 72%)',
                        }}
                      />

                      {/* Rubans retombants (queue d'aronde) posés sur le dessus */}
                      <span
                        className="absolute left-1/2 top-1/2 w-[22px] h-[72px] origin-top"
                        style={{
                          transform: 'translate(-22px, 4px) rotate(24deg) translateZ(2px)',
                          background:
                            'linear-gradient(90deg, #986B1D 0%, #F8E3A9 46%, #C5953B 85%, #845916 100%)',
                          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)',
                          boxShadow: '0 4px 8px rgba(0,0,0,0.35)',
                        }}
                      />
                      <span
                        className="absolute left-1/2 top-1/2 w-[22px] h-[76px] origin-top"
                        style={{
                          transform: 'translate(2px, 4px) rotate(-22deg) translateZ(2px)',
                          background:
                            'linear-gradient(90deg, #A27322 0%, #FFF2C8 48%, #CFA044 82%, #8C6018 100%)',
                          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)',
                          boxShadow: '0 4px 8px rgba(0,0,0,0.35)',
                        }}
                      />

                      {/* Boucles dressées en 3D (gauche, droite, haut, bas) */}
                      <span
                        className="absolute left-1/2 top-1/2 w-[64px] h-[38px] origin-right rounded-[55%_45%_45%_55%/68%_68%_32%_32%] border-[3px] border-[#F5DCA0]/65"
                        style={{
                          transform: 'translate(-68px, -20px) rotateZ(-8deg) rotateY(42deg) translateZ(16px)',
                          background:
                            'linear-gradient(135deg, #FFF7DF 0%, #E7C26E 42%, #B5822B 82%, #7D5414 100%)',
                          boxShadow: 'inset -6px -4px 12px rgba(92,58,12,0.5), 0 8px 14px rgba(0,0,0,0.35)',
                        }}
                      />
                      <span
                        className="absolute left-1/2 top-1/2 w-[64px] h-[38px] origin-left rounded-[45%_55%_55%_45%/68%_68%_32%_32%] border-[3px] border-[#F5DCA0]/65"
                        style={{
                          transform: 'translate(4px, -20px) rotateZ(8deg) rotateY(-42deg) translateZ(16px)',
                          background:
                            'linear-gradient(225deg, #FFF7DF 0%, #E7C26E 42%, #B5822B 82%, #7D5414 100%)',
                          boxShadow: 'inset 6px -4px 12px rgba(92,58,12,0.5), 0 8px 14px rgba(0,0,0,0.35)',
                        }}
                      />
                      <span
                        className="absolute left-1/2 top-1/2 w-[38px] h-[56px] origin-bottom rounded-[60%_60%_42%_42%/52%_52%_48%_48%] border-[3px] border-[#F5DCA0]/55"
                        style={{
                          transform: 'translate(-19px, -60px) rotateX(-46deg) translateZ(14px)',
                          background:
                            'linear-gradient(180deg, #FFF8E2 0%, #E2BA64 46%, #A87624 88%)',
                          boxShadow: 'inset 0 -8px 12px rgba(88,54,10,0.45), 0 6px 12px rgba(0,0,0,0.3)',
                        }}
                      />
                      <span
                        className="absolute left-1/2 top-1/2 w-[36px] h-[50px] origin-top rounded-[42%_42%_60%_60%/48%_48%_52%_52%] border-[3px] border-[#F5DCA0]/55"
                        style={{
                          transform: 'translate(-18px, 6px) rotateX(46deg) translateZ(14px)',
                          background:
                            'linear-gradient(0deg, #FFF8E2 0%, #D9B058 46%, #9B6C20 88%)',
                          boxShadow: 'inset 0 8px 12px rgba(88,54,10,0.42), 0 6px 12px rgba(0,0,0,0.3)',
                        }}
                      />

                      {/* Nœud central satiné bombé */}
                      <span
                        className="absolute left-1/2 top-1/2 w-[30px] h-[30px] rounded-full border border-[#FFF1C4]/70"
                        style={{
                          transform: 'translate(-50%, -50%) translateZ(20px)',
                          background:
                            'radial-gradient(circle at 32% 28%, #FFF9E6 0%, #ECC976 38%, #BE8D32 76%, #795114 100%)',
                          boxShadow:
                            'inset 0 -4px 8px rgba(74,46,8,0.58), 0 8px 16px rgba(0,0,0,0.42)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {!opened && (
            <button
              type="button"
              onClick={handleOpen}
              className="mt-10 px-8 py-3.5 rounded-sm bg-[#C9A45C] text-[#070A12] font-sans text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#E4C47C] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C]"
            >
              Ouvrir le cadeau
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
