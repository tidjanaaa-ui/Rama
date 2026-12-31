/**
 * Rendu lunaire photoréaliste déterministe mis en cache sur canvas hors écran.
 * Reproduit les vraies mers lunaires de la face visible, la granularité du régolithe,
 * les cratères à relief éclairé/ombré, les rayons de Tycho et un terminateur sphérique naturel.
 */

let cachedMoonCanvas: HTMLCanvasElement | null = null;
const CACHE_SIZE = 384;

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function getPhotorealMoonCanvas(): HTMLCanvasElement {
  if (cachedMoonCanvas) return cachedMoonCanvas;

  const canvas = document.createElement('canvas');
  canvas.width = CACHE_SIZE;
  canvas.height = CACHE_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const cx = CACHE_SIZE / 2;
  const cy = CACHE_SIZE / 2;
  const r = CACHE_SIZE * 0.44;
  const rand = seeded(20270101);

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  // Base albédo hauts-plateaux lunaires
  const baseGrad = ctx.createRadialGradient(
    cx - r * 0.28,
    cy - r * 0.22,
    r * 0.08,
    cx,
    cy,
    r * 1.04
  );
  baseGrad.addColorStop(0, '#F7F3E7');
  baseGrad.addColorStop(0.38, '#E7E0CE');
  baseGrad.addColorStop(0.72, '#C8C0AE');
  baseGrad.addColorStop(1, '#9E9788');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  // Micro-variations minérales des hauts-plateaux (régolithe)
  for (let i = 0; i < 420; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * r * 0.98;
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist;
    const pr = 4 + rand() * 22;
    const bright = rand() > 0.48;
    const g = ctx.createRadialGradient(px, py, 0, px, py, pr);
    g.addColorStop(0, bright ? 'rgba(255, 250, 238, 0.09)' : 'rgba(112, 106, 94, 0.08)');
    g.addColorStop(1, 'rgba(180, 174, 160, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mers lunaires réalistes (géographie approximative de la face visible)
  const maria = [
    // Oceanus Procellarum
    { ox: -0.46, oy: -0.08, rx: 0.3, ry: 0.42, rot: -0.18, a: 0.36 },
    { ox: -0.34, oy: 0.14, rx: 0.22, ry: 0.26, rot: 0.22, a: 0.28 },
    // Mare Imbrium
    { ox: -0.22, oy: -0.32, rx: 0.29, ry: 0.24, rot: -0.25, a: 0.38 },
    // Mare Serenitatis
    { ox: 0.14, oy: -0.27, rx: 0.2, ry: 0.18, rot: 0.12, a: 0.34 },
    // Mare Tranquillitatis
    { ox: 0.26, oy: -0.02, rx: 0.22, ry: 0.19, rot: -0.1, a: 0.36 },
    // Mare Crisium
    { ox: 0.54, oy: -0.16, rx: 0.13, ry: 0.11, rot: 0.25, a: 0.35 },
    // Mare Foecunditatis
    { ox: 0.45, oy: 0.16, rx: 0.17, ry: 0.19, rot: -0.28, a: 0.3 },
    // Mare Nectaris
    { ox: 0.28, oy: 0.28, rx: 0.13, ry: 0.11, rot: 0.08, a: 0.26 },
    // Mare Nubium & Humorum
    { ox: -0.18, oy: 0.34, rx: 0.23, ry: 0.17, rot: 0.18, a: 0.3 },
    { ox: -0.44, oy: 0.36, rx: 0.14, ry: 0.12, rot: -0.3, a: 0.28 },
    // Mare Frigoris
    { ox: -0.06, oy: -0.62, rx: 0.36, ry: 0.09, rot: -0.05, a: 0.24 },
  ];

  for (const m of maria) {
    // Plusieurs lobes superposés pour casser tout contour géométrique parfait
    for (let k = 0; k < 5; k++) {
      const jx = (rand() - 0.5) * m.rx * 0.45;
      const jy = (rand() - 0.5) * m.ry * 0.45;
      const sr = 0.62 + rand() * 0.42;
      ctx.save();
      ctx.translate(cx + (m.ox + jx) * r, cy + (m.oy + jy) * r);
      ctx.rotate(m.rot + (rand() - 0.5) * 0.4);
      ctx.scale(1, m.ry / m.rx);
      const rad = m.rx * r * sr;
      const mg = ctx.createRadialGradient(0, 0, rad * 0.08, 0, 0, rad);
      mg.addColorStop(0, `rgba(74, 72, 70, ${m.a * 0.68})`);
      mg.addColorStop(0.58, `rgba(92, 89, 84, ${m.a * 0.42})`);
      mg.addColorStop(1, 'rgba(92, 89, 84, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Rayons d'éjecta clairs de Tycho (sud) et Copernicus (centre-ouest)
  const raySystems = [
    { ox: -0.1, oy: 0.58, count: 22, len: 0.92, a: 0.14 },
    { ox: -0.28, oy: -0.05, count: 14, len: 0.48, a: 0.1 },
  ];
  for (const rs of raySystems) {
    const rx0 = cx + rs.ox * r;
    const ry0 = cy + rs.oy * r;
    for (let i = 0; i < rs.count; i++) {
      const ang = (Math.PI * 2 * i) / rs.count + (rand() - 0.5) * 0.24;
      const length = rs.len * r * (0.45 + rand() * 0.6);
      const ex = rx0 + Math.cos(ang) * length;
      const ey = ry0 + Math.sin(ang) * length;
      const rg = ctx.createLinearGradient(rx0, ry0, ex, ey);
      rg.addColorStop(0, `rgba(255, 252, 244, ${rs.a})`);
      rg.addColorStop(0.4, `rgba(244, 238, 224, ${rs.a * 0.42})`);
      rg.addColorStop(1, 'rgba(244, 238, 224, 0)');
      ctx.strokeStyle = rg;
      ctx.lineWidth = 1.2 + rand() * 2.2;
      ctx.beginPath();
      ctx.moveTo(rx0, ry0);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
  }

  // Cratères avec relief réaliste (creux ombré + bordure éclairée par le soleil à gauche-haut)
  const drawCrater = (px: number, py: number, pr: number, depth: number) => {
    // Intérieur en ombre
    const inner = ctx.createRadialGradient(px + pr * 0.22, py + pr * 0.2, pr * 0.05, px, py, pr);
    inner.addColorStop(0, `rgba(68, 64, 58, ${depth * 0.72})`);
    inner.addColorStop(0.68, `rgba(88, 82, 74, ${depth * 0.36})`);
    inner.addColorStop(1, 'rgba(120, 114, 104, 0)');
    ctx.fillStyle = inner;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();

    // Bordure opposée légèrement éclairée
    ctx.strokeStyle = `rgba(255, 250, 238, ${depth * 0.48})`;
    ctx.lineWidth = Math.max(0.7, pr * 0.14);
    ctx.beginPath();
    ctx.arc(px, py, pr * 0.92, -Math.PI * 0.18, Math.PI * 0.62);
    ctx.stroke();

    // Ombre sur la crête face au soleil
    ctx.strokeStyle = `rgba(54, 50, 46, ${depth * 0.34})`;
    ctx.lineWidth = Math.max(0.7, pr * 0.12);
    ctx.beginPath();
    ctx.arc(px, py, pr * 0.92, Math.PI * 0.78, Math.PI * 1.56);
    ctx.stroke();
  };

  // Grands cratères notables (Tycho, Copernicus, Kepler, Clavius, Plato)
  const majorCraters = [
    { ox: -0.1, oy: 0.58, pr: 0.068, d: 0.45 },
    { ox: -0.28, oy: -0.05, pr: 0.058, d: 0.42 },
    { ox: -0.46, oy: 0.01, pr: 0.036, d: 0.35 },
    { ox: -0.16, oy: 0.72, pr: 0.088, d: 0.34 },
    { ox: -0.14, oy: -0.56, pr: 0.052, d: 0.36 },
    { ox: 0.34, oy: 0.38, pr: 0.048, d: 0.3 },
    { ox: 0.16, oy: -0.1, pr: 0.042, d: 0.28 },
  ];
  for (const mc of majorCraters) {
    drawCrater(cx + mc.ox * r, cy + mc.oy * r, mc.pr * r, mc.d);
  }

  // Petits cratères de surface répartis naturellement
  for (let i = 0; i < 165; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * r * 0.94;
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist;
    const pr = 1.6 + Math.pow(rand(), 2.2) * 9.5;
    drawCrater(px, py, pr, 0.16 + rand() * 0.22);
  }

  // Ombre sphérique réaliste (terminateur doux + assombrissement centre-bord)
  const limbShade = ctx.createRadialGradient(cx - r * 0.22, cy - r * 0.18, r * 0.35, cx, cy, r);
  limbShade.addColorStop(0, 'rgba(255, 252, 244, 0.08)');
  limbShade.addColorStop(0.66, 'rgba(28, 30, 38, 0.06)');
  limbShade.addColorStop(0.88, 'rgba(18, 22, 34, 0.28)');
  limbShade.addColorStop(1, 'rgba(8, 12, 24, 0.62)');
  ctx.fillStyle = limbShade;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  // Terminateur de phase (lune gibbeuse presque pleine, clair de terre bleuté très doux)
  const terminator = ctx.createRadialGradient(
    cx + r * 1.18,
    cy - r * 0.08,
    r * 0.2,
    cx + r * 0.86,
    cy - r * 0.06,
    r * 1.15
  );
  terminator.addColorStop(0, 'rgba(9, 13, 26, 0.78)');
  terminator.addColorStop(0.45, 'rgba(15, 21, 40, 0.42)');
  terminator.addColorStop(0.75, 'rgba(22, 28, 48, 0.12)');
  terminator.addColorStop(1, 'rgba(22, 28, 48, 0)');
  ctx.fillStyle = terminator;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  ctx.restore();
  cachedMoonCanvas = canvas;
  return canvas;
}

export function drawPhotorealMoon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  timeSec: number
): void {
  const breathe = 0.96 + 0.04 * Math.sin(timeSec * 0.35);

  ctx.save();

  // Grand voile atmosphérique nocturne (diffusion réaliste)
  const outerHalo = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 4.4 * breathe);
  outerHalo.addColorStop(0, 'rgba(244, 232, 198, 0.28)');
  outerHalo.addColorStop(0.24, 'rgba(196, 208, 234, 0.12)');
  outerHalo.addColorStop(0.54, 'rgba(124, 146, 194, 0.045)');
  outerHalo.addColorStop(1, 'rgba(7, 10, 18, 0)');
  ctx.fillStyle = outerHalo;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 4.4 * breathe, 0, Math.PI * 2);
  ctx.fill();

  // Auréole intérieure lumineuse
  const innerHalo = ctx.createRadialGradient(cx, cy, radius * 0.94, cx, cy, radius * 1.65);
  innerHalo.addColorStop(0, 'rgba(255, 249, 230, 0.42)');
  innerHalo.addColorStop(0.45, 'rgba(232, 214, 174, 0.15)');
  innerHalo.addColorStop(1, 'rgba(232, 214, 174, 0)');
  ctx.fillStyle = innerHalo;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 1.65, 0, Math.PI * 2);
  ctx.fill();

  // Dessine le disque texturé photoréaliste
  const moonImg = getPhotorealMoonCanvas();
  const drawSize = radius / 0.44;
  ctx.drawImage(moonImg, cx - drawSize / 2, cy - drawSize / 2, drawSize, drawSize);

  ctx.restore();
}
