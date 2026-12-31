import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Trash2 } from 'lucide-react';

export interface PersonalWish {
  id: string;
  text: string;
  createdAt: string;
  done: boolean;
}

const STORAGE_KEY = 'ramatoulaye_wishes_2027';

type FilterMode = 'all' | 'pending' | 'done';

interface WishesNotebookProps {
  onWishAdded: (clientX?: number, clientY?: number) => void;
}

function loadWishes(): PersonalWish[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is PersonalWish =>
        item && typeof item.id === 'string' && typeof item.text === 'string'
    );
  } catch {
    return [];
  }
}

export function WishesNotebook({ onWishAdded }: WishesNotebookProps) {
  const [wishes, setWishes] = useState<PersonalWish[]>(() =>
    typeof window !== 'undefined' ? loadWishes() : []
  );
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Stockage local indisponible
    }
  }, [wishes]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;

    const btn = e.currentTarget.querySelector('button[type="submit"]');
    const rect = btn?.getBoundingClientRect();

    const newWish: PersonalWish = {
      id: `${Date.now()}-${wishes.length}`,
      text: cleaned,
      createdAt: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      done: false,
    };

    setWishes((prev) => [newWish, ...prev]);
    setDraft('');
    if (filter === 'done') setFilter('all');
    onWishAdded(rect ? rect.left + rect.width / 2 : undefined, rect ? rect.top : undefined);
  };

  const toggleWish = (id: string) => {
    setWishes((prev) => prev.map((w) => (w.id === id ? { ...w, done: !w.done } : w)));
  };

  const deleteWish = (id: string) => {
    setWishes((prev) => prev.filter((w) => w.id !== id));
  };

  const filtered = wishes.filter((w) => {
    if (filter === 'pending') return !w.done;
    if (filter === 'done') return w.done;
    return true;
  });

  const doneCount = wishes.filter((w) => w.done).length;

  return (
    <section
      id="voeux"
      className="parchment-sheet relative overflow-hidden text-[#221206] py-24 sm:py-32 px-6 border-t border-[#8E6533]/45"
    >
      <div
        aria-hidden="true"
        className="parchment-grain pointer-events-none absolute inset-0"
      />
      <div className="relative z-10 max-w-[820px] mx-auto">
        <header className="text-center mb-14">
          <p className="font-sans text-xs font-semibold tracking-[0.24em] uppercase text-[#5C1A26] mb-3">
            Espace personnel · 2027
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#221206] [text-wrap:balance]">
            Ton Carnet de Souhaits 2027
          </h2>
          <p className="mt-4 max-w-xl mx-auto font-hand font-bold text-[19px] sm:text-[21px] leading-relaxed text-[#3B210C]">
            Inscris ici tes prières, tes envies et les projets que tu portes pour cette année. Chaque
            souhait ajouté demeure gardé dans ce navigateur et fait s’envoler une lanterne.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mb-12">
          <label htmlFor="wish-input" className="sr-only">
            Écrire un souhait pour 2027
          </label>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end border-b border-[#6E4412]/55 pb-3">
            <input
              id="wish-input"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Écrire un souhait que tu confies à 2027..."
              maxLength={220}
              className="flex-1 bg-transparent font-hand font-bold text-[20px] text-[#221206] placeholder:text-[#5C3A16]/65 py-2 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="px-6 py-2.5 rounded-sm bg-[#221206] text-[#FBF2D4] font-sans text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#5C1A26] transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1A26]"
            >
              Déposer le vœu
            </button>
          </div>
        </form>

        {/* Barre de filtres et compteur sobre */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#6E4412]/28">
          <div className="flex items-center gap-1 p-1 bg-[#D6AD58]/55 rounded-sm w-fit border border-[#6E4412]/22">
            {(
              [
                { id: 'all', label: 'Tous' },
                { id: 'pending', label: 'À réaliser' },
                { id: 'done', label: 'Réalisés' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-sm font-sans text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-[#FFF3CC] text-[#221206] shadow-xs'
                    : 'text-[#3B210C] hover:text-[#221206]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="font-sans text-xs font-medium text-[#3B210C] tabular-nums">
            {wishes.length} {wishes.length > 1 ? 'souhaits enregistrés' : 'souhait enregistré'} ·{' '}
            {doneCount} {doneCount > 1 ? 'réalisés' : 'réalisé'}
          </p>
        </div>

        {/* Liste éditoriale */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-hand font-bold text-2xl text-[#3B210C]">
              {wishes.length === 0
                ? 'Les premières pages de ton carnet t’attendent.'
                : 'Aucun souhait dans cette rubrique pour le moment.'}
            </p>
            {wishes.length === 0 && (
              <p className="mt-2 font-hand font-bold text-base text-[#5C3A16]">
                Écris une intention ci dessus pour allumer ta première lanterne.
              </p>
            )}
          </div>
        ) : (
          <ul className="divide-y divide-[#6E4412]/24">
            {filtered.map((wish) => (
              <li
                key={wish.id}
                className="group flex items-start justify-between gap-4 py-5"
              >
                <button
                  type="button"
                  onClick={() => toggleWish(wish.id)}
                  className="flex items-start gap-4 text-left flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C1A26] rounded-sm"
                >
                  <span
                    className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors border ${
                      wish.done
                        ? 'bg-[#5C1A26] border-[#5C1A26] text-[#FBF2D4]'
                        : 'border-[#5C3A16] text-transparent group-hover:border-[#5C1A26]'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block font-hand font-bold text-[20px] leading-relaxed transition-colors ${
                        wish.done ? 'line-through text-[#5C3A16]/70' : 'text-[#221206]'
                      }`}
                    >
                      {wish.text}
                    </span>
                    <span className="mt-1 block font-sans text-[11px] font-medium text-[#5C3A16]">
                      {wish.createdAt} · {wish.done ? 'Réalisé' : 'En chemin'}
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => deleteWish(wish.id)}
                  aria-label="Supprimer ce souhait"
                  className="p-2 text-[#5C3A16] hover:text-[#5C1A26] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#5C1A26] rounded-sm"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
