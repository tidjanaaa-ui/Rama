import { useEffect, useRef } from 'react';
import { drawPhotorealMoon } from '../lib/moonRenderer';

interface PhotorealMoonProps {
  className?: string;
}

export function PhotorealMoon({ className = '' }: PhotorealMoonProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const size = 280;
    canvas.width = Math.floor(size * dpr);
    canvas.height = Math.floor(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawPhotorealMoon(ctx, size / 2, size / 2, 58, 0);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
