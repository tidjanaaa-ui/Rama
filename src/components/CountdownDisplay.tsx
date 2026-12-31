import { useEffect, useState } from 'react';

interface CountdownDisplayProps {
  targetIso: string;
  label?: string;
  arrivedText: string;
  variant?: 'midnight' | 'parchment';
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeParts(targetMs: number): TimeParts {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, arrived: false };
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function CountdownDisplay({
  targetIso,
  label,
  arrivedText,
  variant = 'midnight',
}: CountdownDisplayProps) {
  const targetMs = new Date(targetIso).getTime();
  const [parts, setParts] = useState<TimeParts>(() => computeParts(targetMs));

  useEffect(() => {
    setParts(computeParts(targetMs));
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setParts(computeParts(targetMs));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  const isParchment = variant === 'parchment';

  if (parts.arrived) {
    return (
      <div className="text-center">
        {label && (
          <p
            className={`font-sans text-xs tracking-[0.22em] uppercase mb-2 ${
              isParchment ? 'text-[#6A4A28]' : 'text-[#C9A45C]'
            }`}
          >
            {label}
          </p>
        )}
        <p
          className={`font-display text-xl sm:text-2xl italic ${
            isParchment ? 'text-[#4A3321]' : 'text-[#E4C47C]'
          }`}
        >
          {arrivedText}
        </p>
      </div>
    );
  }

  const units = [
    { value: pad(parts.days), title: 'Jours' },
    { value: pad(parts.hours), title: 'Heures' },
    { value: pad(parts.minutes), title: 'Minutes' },
    { value: pad(parts.seconds), title: 'Secondes' },
  ];

  return (
    <div className="flex flex-col items-center gap-2.5">
      {label && (
        <p
          className={`font-sans text-[11px] sm:text-xs tracking-[0.24em] uppercase ${
            isParchment ? 'text-[#6A4A28]' : 'text-[#C9A45C]/90'
          }`}
        >
          {label}
        </p>
      )}
      <div className="flex items-baseline gap-4 sm:gap-7">
        {units.map((u, idx) => (
          <div key={u.title} className="flex items-baseline gap-4 sm:gap-7">
            <div className="flex flex-col items-center min-w-[46px] sm:min-w-[60px]">
              <span
                className={`font-display tabular-nums text-3xl sm:text-4xl font-medium tracking-tight leading-none ${
                  isParchment ? 'text-[#4A3321]' : 'text-[#FBF9F5]'
                }`}
              >
                {u.value}
              </span>
              <span
                className={`font-sans text-[10px] sm:text-[11px] tracking-[0.18em] uppercase mt-1.5 ${
                  isParchment ? 'text-[#6E4E2D]' : 'text-[#C9A45C]/80'
                }`}
              >
                {u.title}
              </span>
            </div>
            {idx < units.length - 1 && (
              <span
                aria-hidden="true"
                className={`font-display text-xl sm:text-2xl -translate-y-2 ${
                  isParchment ? 'text-[#8C6438]/60' : 'text-[#C9A45C]/45'
                }`}
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
