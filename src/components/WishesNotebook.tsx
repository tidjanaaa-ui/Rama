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
      className="bg-[#F3EEE4] text-[#1C1917] py-24 sm:py-32 px-6 border-t border-[#D6CEBE]/70"
    >
      <div className="max-w-[820px] mx-auto">
        <header className="text-center mb-14">
          <p className="font-sans text-xs tracking-[0.24em] uppercase text-[#7F2D3A] mb-3">
            Espace personnel · 2027
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#1C1917] [text-wrap:balance]">
            Ton Carnet de Souhaits 2027
          </h2>
          <p className="mt-4 max-w-xl mx-auto font-serif text-base leading-relaxed text-[#574E47]">
            Inscris ici tes prières, tes envies et les projets que tu portes pour cette année. Chaque
            souhait ajouté demeure gardé dans ce navigateur et fait s’envoler une lanterne.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mb-12">
          <label htmlFor="wish-input" className="sr-only">
            Écrire un souhait pour 2027
          </label>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end border-b border-[#C9A45C]/65 pb-3">
            <input
              id="wish-input"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Écrire un souhait que tu confies à 2027..."
              maxLength={220}
              className="flex-1 bg-transparent font-serif text-[17px] text-[#1C1917] placeholder:text-[#8E8275] py-2 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="px-6 py-2.5 rounded-sm bg-[#1C1917] text-[#FBF9F5] font-sans text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#7F2D3A] transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F2D3A]"
            >
              Déposer le vœu
            </button>
          </div>
        </form>

        {/* Barre de filtres et compteur sobre */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#1C1917]/12">
          <div className="flex items-center gap-1 p-1 bg-[#E8E0D2] rounded-sm w-fit">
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
                className={`px-3.5 py-1.5 rounded-sm font-sans text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#574E47] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="font-sans text-xs text-[#574E47] tabular-nums">
            {wishes.length} {wishes.length > 1 ? 'souhaits enregistrés' : 'souhait enregistré'} ·{' '}
            {doneCount} {doneCount > 1 ? 'réalisés' : 'réalisé'}
          </p>
        </div>

        {/* Liste éditoriale */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-2xl italic text-[#6E6359]">
              {wishes.length === 0
                ? 'Les premières pages de ton carnet t’attendent.'
                : 'Aucun souhait dans cette rubrique pour le moment.'}
            </p>
            {wishes.length === 0 && (
              <p className="mt-2 font-serif text-sm text-[#7B6F63]">
                Écris une intention ci dessus pour allumer ta première lanterne.
              </p>
            )}
          </div>
        ) : (
          <ul className="divide-y divide-[#1C1917]/10">
            {filtered.map((wish) => (
              <li
                key={wish.id}
                className="group flex items-start justify-between gap-4 py-5"
              >
                <button
                  type="button"
                  onClick={() => toggleWish(wish.id)}
                  className="flex items-start gap-4 text-left flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7F2D3A] rounded-sm"
                >
                  <span
                    className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors border ${
                      wish.done
                        ? 'bg-[#7F2D3A] border-[#7F2D3A] text-[#FBF9F5]'
                        : 'border-[#8C7A68] text-transparent group-hover:border-[#7F2D3A]'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block font-serif text-[17px] leading-relaxed transition-colors ${
                        wish.done ? 'line-through text-[#7B6F63]' : 'text-[#1C1917]'
                      }`}
                    >
                      {wish.text}
                    </span>
                    <span className="mt-1 block font-sans text-[11px] text-[#7B6F63]">
                      {wish.createdAt} · {wish.done ? 'Réalisé' : 'En chemin'}
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => deleteWish(wish.id)}
                  aria-label="Supprimer ce souhait"
                  className="p-2 text-[#8C7A68] hover:text-[#7F2D3A] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#7F2D3A] rounded-sm"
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
