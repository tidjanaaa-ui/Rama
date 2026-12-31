import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

interface ScratchRevealProps {
  message: string;
  onRevealed?: () => void;
}

export function ScratchReveal({ message, onRevealed }: ScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const drawingRef = useRef(false);
  const revealedRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const moveCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const paintFoil = () => {
      if (revealedRef.current) return;
      const rect = container.getBoundingClientRect();
      const width = Math.max(240, Math.floor(rect.width));
      const height = Math.max(92, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';

      // Feuille d'or brossée réaliste
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#B88D3E');
      grad.addColorStop(0.28, '#E6C982');
      grad.addColorStop(0.55, '#CFA653');
      grad.addColorStop(0.8, '#ECD494');
      grad.addColorStop(1, '#A97E33');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Fines rayures satinées métalliques
      ctx.strokeStyle = 'rgba(255, 248, 224, 0.22)';
      ctx.lineWidth = 1;
      for (let i = -height; i < width + height; i += 7) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - height * 0.45, height);
        ctx.stroke();
      }

      // Légère ombre intérieure
      ctx.strokeStyle = 'rgba(92, 62, 22, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(4, 4, width - 8, height - 8);

      // Indication discrète sur la feuille dorée
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = 'rgba(66, 44, 16, 0.86)';
      ctx.fillText('GRATTER POUR DÉCOUVRIR', width / 2, height / 2);
    };

    paintFoil();
    window.addEventListener('resize', paintFoil);
    return () => window.removeEventListener('resize', paintFoil);
  }, []);

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    const step = 32; // Échantillonnage rapide sans saccade
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * step) {
      total += 1;
      if (data[i] < 110) transparent += 1;
    }

    if (total > 0 && transparent / total >= 0.38) {
      revealedRef.current = true;
      setRevealed(true);
      onRevealed?.();
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 34;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
    moveCountRef.current += 1;
    if (moveCountRef.current % 6 === 0) {
      checkProgress();
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    drawingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || revealedRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
    checkProgress();
  };

  return (
    <div className="mt-10 flex flex-col items-center">
      <div
        ref={containerRef}
        className="relative w-full max-w-[440px] min-h-[104px] rounded-[4px] border border-[#7A5529]/45 bg-[#FBF3E0]/85 flex items-center justify-center px-6 py-5 overflow-hidden select-none shadow-[inset_0_2px_10px_rgba(122,85,41,0.16)]"
      >
        <p className="text-center font-hand text-[23px] sm:text-[26px] leading-snug text-[#5B252E]">
          {message}
        </p>

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Zone dorée à gratter pour révéler un mot secret"
          className={`absolute inset-0 w-full h-full touch-none cursor-grab active:cursor-grabbing transition-opacity duration-700 ${
            revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
      </div>
    </div>
  );
}
