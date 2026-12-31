import { useCallback, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { THOUSAND_WISHES } from '../data/wishes';

interface CorridorItem {
  slot: number;
  side: 'left' | 'right';
  delaySec: number;
  staticTopPct: number;
  wishIndex: number;
  colorClass: string;
}

const SLOTS_PER_SIDE = 5;
const DURATION_SEC = 25;
const INTERVAL_SEC = DURATION_SEC / SLOTS_PER_SIDE; // 5s exactement entre chaque vœu d'une même ligne
const TOTAL_SLOTS = SLOTS_PER_SIDE * 2;

function createInitialItems(): CorridorItem[] {
  const items: CorridorItem[] = [];
  for (let i = 0; i < SLOTS_PER_SIDE; i++) {
    // Ligne indienne gauche : même colonne, même vitesse, espacement strict de 5s
    items.push({
      slot: i,
      side: 'left',
      delaySec: -i * INTERVAL_SEC,
      staticTopPct: 12 + i * 18,
      wishIndex: i * 2,
      colorClass: i % 2 === 0 ? 'text-[#E8CB88]' : 'text-[#FBF9F5]',
    });

    // Ligne indienne droite : même colonne, même vitesse, décalée d'un demi-pas (2,5s)
    items.push({
      slot: SLOTS_PER_SIDE + i,
      side: 'right',
      delaySec: -i * INTERVAL_SEC - INTERVAL_SEC / 2,
      staticTopPct: 18 + i * 18,
      wishIndex: i * 2 + 1,
      colorClass: i % 2 === 0 ? 'text-[#FBF9F5]' : 'text-[#E8CB88]',
    });
  }
  return items;
}

export function CorridorWishes() {
  const initial = useMemo(() => createInitialItems(), []);
  const [indices, setIndices] = useState<number[]>(() => initial.map((x) => x.wishIndex));
  const nextCursorRef = useRef<number>(TOTAL_SLOTS);

  // À chaque arrivée en haut, le vœu suivant du catalogue des 1 000 vœux entre en queue de file
  const handleIteration = useCallback((slot: number) => {
    const nextIdx = nextCursorRef.current % THOUSAND_WISHES.length;
    nextCursorRef.current = (nextIdx + 1) % THOUSAND_WISHES.length;
    setIndices((prev) => {
      if (prev[slot] === nextIdx) return prev;
      const copy = prev.slice();
      copy[slot] = nextIdx;
      return copy;
    });
  }, []);

  const leftItems = useMemo(() => initial.filter((item) => item.side === 'left'), [initial]);
  const rightItems = useMemo(() => initial.filter((item) => item.side === 'right'), [initial]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none wish-corridor-mask [contain:layout_style_paint]"
    >
      {/* Ligne indienne gauche */}
      <div className="absolute inset-y-0 left-3 sm:left-6 lg:left-10 w-[38%] sm:w-[27%] lg:w-[25%] overflow-hidden">
        {leftItems.map((item) => {
          const style = {
            '--wish-duration': `${DURATION_SEC}s`,
            '--wish-delay': `${item.delaySec}s`,
            '--wish-opacity': '0.82',
            '--wish-static-top': `${item.staticTopPct}%`,
          } as CSSProperties;

          return (
            <p
              key={item.slot}
              style={style}
              onAnimationIteration={() => handleIteration(item.slot)}
              className={`wish-float absolute top-0 left-0 w-full max-w-[260px] font-serif text-[11.5px] sm:text-[13.5px] lg:text-[14.5px] italic leading-snug sm:leading-relaxed ${item.colorClass} [text-shadow:0_2px_12px_rgba(7,10,18,0.95),0_0_3px_rgba(7,10,18,0.98)]`}
            >
              {THOUSAND_WISHES[indices[item.slot]]}
            </p>
          );
        })}
      </div>

      {/* Ligne indienne droite */}
      <div className="absolute inset-y-0 right-3 sm:right-6 lg:right-10 w-[38%] sm:w-[27%] lg:w-[25%] overflow-hidden">
        {rightItems.map((item) => {
          const style = {
            '--wish-duration': `${DURATION_SEC}s`,
            '--wish-delay': `${item.delaySec}s`,
            '--wish-opacity': '0.82',
            '--wish-static-top': `${item.staticTopPct}%`,
          } as CSSProperties;

          return (
            <p
              key={item.slot}
              style={style}
              onAnimationIteration={() => handleIteration(item.slot)}
              className={`wish-float absolute top-0 right-0 w-full max-w-[260px] text-right font-serif text-[11.5px] sm:text-[13.5px] lg:text-[14.5px] italic leading-snug sm:leading-relaxed ${item.colorClass} [text-shadow:0_2px_12px_rgba(7,10,18,0.95),0_0_3px_rgba(7,10,18,0.98)]`}
            >
              {THOUSAND_WISHES[indices[item.slot]]}
            </p>
          );
        })}
      </div>
    </div>
  );
}
