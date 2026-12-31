import { useState } from 'react';
import { Download, Volume2, VolumeX } from 'lucide-react';
import {
  GRAND_LETTER,
  HERO_CONTENT,
  IMAGES,
  RECIPIENT,
  TRIPTYCH_ITEMS,
  TWELVE_MONTHS,
} from '../data/content';
import { downloadSouvenirCard } from '../lib/downloadCard';
import { WishesNotebook } from './WishesNotebook';
import { LuxuryGiftBox } from './LuxuryGiftBox';
import { PhotorealMoon } from './PhotorealMoon';

interface EditorialSectionsProps {
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onOpenManuscript: () => void;
  onTriggerFireworks: () => void;
  onLaunchWishScroll: () => void;
  onWishAdded: (clientX?: number, clientY?: number) => void;
  onReplayEnvelope: () => void;
  onGiftOpen: () => void;
}

export function EditorialSections({
  musicEnabled,
  onToggleMusic,
  onOpenManuscript,
  onTriggerFireworks,
  onLaunchWishScroll,
  onWishAdded,
  onReplayEnvelope,
  onGiftOpen,
}: EditorialSectionsProps) {
  const [selectedMonth, setSelectedMonth] = useState<number>(0);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const markError = (key: string) => {
    setImageErrors((prev) => ({ ...prev, [key]: true }));
  };

  const handleMonthClick = (idx: number) => {
    setSelectedMonth(idx);
  };

  const activeMonth = TWELVE_MONTHS[selectedMonth];

  return (
    <div className="relative z-20 min-h-screen w-full bg-[#070A12] text-[#FBF9F5]">
      {/* Barre de navigation fluide sans aucun mot de marque à gauche */}
      <header className="sticky top-0 z-40 bg-[#070A12]/96 border-b border-[#C9A45C]/18">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Espace volontairement vide à gauche (aucun logo ni mot de marque) */}
          <div className="hidden md:block w-16 shrink-0" aria-hidden="true" />

          <nav
            aria-label="Navigation principale"
            className="flex items-center gap-4 sm:gap-8 overflow-x-auto no-scrollbar"
          >
            <a
              href="#la-lettre"
              className="font-sans text-[12px] sm:text-[13px] tracking-[0.06em] text-[#FBF9F5]/82 hover:text-[#E4C47C] transition-colors whitespace-nowrap shrink-0"
            >
              La Lettre
            </a>
            <a
              href="#ce-que-tu-es"
              className="font-sans text-[12px] sm:text-[13px] tracking-[0.06em] text-[#FBF9F5]/82 hover:text-[#E4C47C] transition-colors whitespace-nowrap shrink-0"
            >
              Ce que tu es
            </a>
            <a
              href="#douze-mois"
              className="font-sans text-[12px] sm:text-[13px] tracking-[0.06em] text-[#FBF9F5]/82 hover:text-[#E4C47C] transition-colors whitespace-nowrap shrink-0"
            >
              12 Mois
            </a>
            <a
              href="#voeux"
              className="font-sans text-[12px] sm:text-[13px] tracking-[0.06em] text-[#FBF9F5]/82 hover:text-[#E4C47C] transition-colors whitespace-nowrap shrink-0"
            >
              Tes Vœux
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicEnabled ? 'Couper la musique au piano' : 'Activer la musique au piano'}
              title={musicEnabled ? 'Couper la musique' : 'Musique au piano'}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#E4C47C]/85 hover:text-[#E4C47C] hover:bg-[#C9A45C]/12 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#E4C47C]"
            >
              {musicEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onLaunchWishScroll}
              className="px-4 sm:px-5 py-2 rounded-sm bg-[#C9A45C] text-[#070A12] font-sans text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#E4C47C] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C47C]"
            >
              Lancer un vœu
            </button>
          </div>
        </div>
      </header>

      {/* HERO EN DEUX COLONNES */}
      <section className="relative bg-midnight-sky py-16 sm:py-24 lg:py-28 px-6 overflow-hidden">
        {/* Grande lune photoréaliste ancrée dans le haut du ciel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 -right-6 sm:-top-10 sm:right-2 lg:-top-8 lg:right-8 z-0"
        >
          <PhotorealMoon className="w-[210px] h-[210px] sm:w-[270px] sm:h-[270px] lg:w-[300px] lg:h-[300px]" />
        </div>

        <div className="relative z-10 max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 text-left">
            <h1 className="font-display text-[clamp(2.6rem,5.2vw,4.25rem)] font-medium leading-[1.06] tracking-tight text-[#FBF9F5] [text-wrap:balance]">
              {HERO_CONTENT.title}
            </h1>

            <div className="my-8 w-20 h-px bg-[#C9A45C]/50" />

            <p className="max-w-[56ch] font-serif text-base sm:text-[18px] leading-[1.82] text-[#FBF9F5]/84">
              {HERO_CONTENT.lead}
            </p>
          </div>

          {/* Photographie cliquable de la lettre blanche scellée sur velours bleu nuit */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <button
              type="button"
              onClick={onOpenManuscript}
              aria-label="Ouvrir le manuscrit secret écrit sur papier doré ancien"
              className="group relative w-full max-w-[390px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C] rounded-[4px]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-[#C9A45C]/30 bg-[#0E1322] shadow-[0_26px_70px_rgba(0,0,0,0.62)]">
                {!imageErrors.hero ? (
                  <img
                    src={IMAGES.heroSealedLetter}
                    alt="Lettre blanche scellée à la cire d’or sur velours bleu nuit entourée de pétales de rose"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    onError={() => markError('hero')}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[radial-gradient(circle_at_50%_40%,#1E2540_0%,#0B0F1D_100%)]">
                    <span className="font-script text-4xl text-[#E4C47C]">Ramatoulaye</span>
                    <span className="mt-3 font-serif text-sm text-[#FBF9F5]/75">
                      Lettre scellée pour 2027
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/80 via-[#070A12]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#E4C47C]">
                      Lettre scellée
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#FBF9F5]">
                      Toucher pour ouvrir le manuscrit
                    </p>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Lettre sur fond doré avec écriture manuscrite bien lisible (commence directement sans titre) */}
      <section
        id="la-lettre"
        className="parchment-sheet relative overflow-hidden text-[#221206] py-24 sm:py-32 px-6 border-t border-[#8E6533]/45"
      >
        <div
          aria-hidden="true"
          className="parchment-grain pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 max-w-[1060px] mx-auto">
          <div className="space-y-12 sm:space-y-14">
            {GRAND_LETTER.sections.map((sec, idx) => (
              <div
                key={sec.note.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start"
              >
                <div className="lg:col-span-8">
                  <p
                    className={`font-hand font-bold text-[21px] sm:text-[24px] leading-[1.82] tracking-[0.01em] text-[#221206] [text-shadow:0_1px_0_rgba(255,246,214,0.5)] max-w-[62ch] ${
                      idx === 0 ? 'editorial-drop-cap' : ''
                    }`}
                  >
                    {sec.body}
                  </p>
                </div>

                <aside className="lg:col-span-4 lg:pt-2 lg:border-t lg:border-[#6E4412]/40">
                  <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5C1A26]">
                    Note {sec.note.marker} · {sec.note.caption}
                  </p>
                  <p className="mt-2 font-hand font-bold text-[17px] leading-[1.7] text-[#3B210C] [text-shadow:0_1px_0_rgba(255,246,214,0.45)]">
                    {sec.note.text}
                  </p>
                </aside>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-[#6E4412]/35 max-w-[66ch]">
            <p className="font-script text-[36px] sm:text-[46px] text-[#4E1520] [text-shadow:0_1px_0_rgba(255,246,214,0.5)] leading-snug">
              {GRAND_LETTER.closing}
            </p>
          </div>
        </div>
      </section>

      {/* CE QUE TU ES (Triptyque photographique) */}
      <section
        id="ce-que-tu-es"
        className="bg-[#0B0F1D] text-[#FBF9F5] py-24 sm:py-32 px-6"
      >
        <div className="max-w-[1160px] mx-auto">
          <header className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
            <p className="font-sans text-xs tracking-[0.24em] uppercase text-[#C9A45C] mb-3">
              Triptyque · {RECIPIENT.fullName}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#FBF9F5] [text-wrap:balance]">
              Ce que tu es
            </h2>
            <p className="mt-4 font-serif text-base sm:text-[17px] leading-relaxed text-[#FBF9F5]/72">
              Trois reflets silencieux de la femme rare que j’ai eu la grâce de connaître.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {TRIPTYCH_ITEMS.map((item) => (
              <figure key={item.id} className="flex flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] border border-[#C9A45C]/22 bg-[#131829]">
                  {!imageErrors[item.id] ? (
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      onError={() => markError(item.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-center bg-[radial-gradient(circle_at_50%_40%,#1F2640_0%,#0B0F1D_100%)]">
                      <span className="font-display text-3xl text-[#E4C47C]">{item.title}</span>
                    </div>
                  )}
                </div>
                <figcaption className="mt-6">
                  <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9A45C]">
                    {item.roman} · {item.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-[28px] font-medium text-[#FBF9F5]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 font-serif text-[15px] leading-[1.78] text-[#FBF9F5]/76">
                    {item.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 12 MOIS DE PROMESSES (Saisons authentiques du Sénégal sur fond doré) */}
      <section
        id="douze-mois"
        className="parchment-sheet relative overflow-hidden text-[#221206] py-24 sm:py-32 px-6 border-t border-[#8E6533]/45"
      >
        <div
          aria-hidden="true"
          className="parchment-grain pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 max-w-[1160px] mx-auto">
          <header className="max-w-2xl mb-14">
            <p className="font-sans text-xs font-semibold tracking-[0.24em] uppercase text-[#5C1A26] mb-3">
              Calendrier sénégalais · 2027
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#221206] [text-wrap:balance]">
              12 Mois de promesses
            </h2>
            <p className="mt-4 font-hand font-bold text-[19px] sm:text-[21px] leading-relaxed text-[#3B210C]">
              Au rythme de nos vraies saisons au Sénégal : la douceur des alizés de la saison sèche,
              le parfum des mangues de mai et la bénédiction des pluies d’hivernage.
            </p>
          </header>

          {/* Grille des 12 mois */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {TWELVE_MONTHS.map((month) => {
              const isSelected = selectedMonth === month.index;

              return (
                <button
                  key={month.name}
                  type="button"
                  onClick={() => handleMonthClick(month.index)}
                  className={`group text-left p-6 rounded-[3px] transition-all duration-200 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1A26] ${
                    isSelected
                      ? 'bg-[#FFF1C4]/75 border-[#5C3A16]/60 shadow-sm'
                      : 'bg-[#FBE6A6]/38 border-[#6E4412]/28 hover:border-[#5C3A16]/55 hover:bg-[#FFF0BD]/62'
                  }`}
                >
                  <span className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5C3A16]">
                    {month.season}
                  </span>

                  <h3 className="mt-2 font-display text-3xl font-semibold text-[#221206]">
                    {month.name}
                  </h3>
                  <p className="mt-1 font-hand font-bold text-[17px] text-[#5C1A26]">
                    {month.theme}
                  </p>
                  <p className="mt-2.5 font-hand font-bold text-[17px] leading-[1.66] text-[#2A1708]">
                    {month.promise}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Panneau actif */}
          <div className="mt-12 pt-10 border-t border-[#6E4412]/38">
            <div className="max-w-2xl">
              <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-[#5C1A26]">
                {activeMonth.name} · {activeMonth.season}
              </p>
              <p className="mt-2 font-hand font-bold text-2xl sm:text-[26px] leading-relaxed text-[#221206]">
                {activeMonth.promise}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CARNET DE SOUHAITS 2027 (localStorage + envol de lanterne) */}
      <WishesNotebook onWishAdded={onWishAdded} />

      {/* CADEAU 3D RÉALISTE À LA FIN */}
      <LuxuryGiftBox onOpenGift={onGiftOpen} />

      {/* PIED DE PAGE BLEU NUIT */}
      <footer className="bg-[#070A12] text-[#FBF9F5] py-20 px-6 border-t border-[#C9A45C]/20">
        <div className="max-w-[980px] mx-auto text-center">
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#FBF9F5]">
            {RECIPIENT.fullName}
          </h2>

          <p className="mt-6 max-w-lg mx-auto font-serif text-sm sm:text-[15px] leading-relaxed text-[#FBF9F5]/68">
            Conserve une carte souvenir en haute résolution dédiée à cette année 2027, ou relance
            l’instant d’ouverture depuis le ciel de minuit.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={downloadSouvenirCard}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-sm bg-[#C9A45C] text-[#070A12] font-sans text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#E4C47C] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C]"
            >
              <Download className="w-4 h-4" />
              Télécharger la carte 2027
            </button>

            <button
              type="button"
              onClick={onTriggerFireworks}
              className="px-6 py-3 rounded-sm border border-[#C9A45C]/50 text-[#E4C47C] font-sans text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#C9A45C]/12 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C]"
            >
              Feux d’artifice
            </button>

            <button
              type="button"
              onClick={onReplayEnvelope}
              className="px-6 py-3 rounded-sm border border-[#FBF9F5]/22 text-[#FBF9F5]/82 font-sans text-xs font-medium tracking-[0.14em] uppercase hover:border-[#FBF9F5]/55 hover:text-[#FBF9F5] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C47C]"
            >
              Revoir l’enveloppe
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
