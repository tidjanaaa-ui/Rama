/**
 * Génère et télécharge une carte souvenir PNG haute résolution (1600x2000)
 * dédiée à Ramatoulaye Ndiaye pour le Nouvel An 2027.
 */
export function downloadSouvenirCard(): void {
  const width = 1600;
  const height = 2000;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Fond ciel velours bleu nuit
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#070A12');
  bg.addColorStop(0.5, '#0E1426');
  bg.addColorStop(1, '#141A2E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Halo doré discret en haut
  const topGlow = ctx.createRadialGradient(width / 2, 340, 40, width / 2, 340, 760);
  topGlow.addColorStop(0, 'rgba(201, 164, 92, 0.16)');
  topGlow.addColorStop(1, 'rgba(201, 164, 92, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, width, height);

  // Voile bordeaux feutré en bas
  const bottomGlow = ctx.createRadialGradient(width / 2, height - 220, 40, width / 2, height - 220, 760);
  bottomGlow.addColorStop(0, 'rgba(127, 45, 58, 0.22)');
  bottomGlow.addColorStop(1, 'rgba(127, 45, 58, 0)');
  ctx.fillStyle = bottomGlow;
  ctx.fillRect(0, 0, width, height);

  // Étoiles subtiles déterministes
  for (let i = 0; i < 95; i++) {
    const sx = ((i * 397) % 1480) + 60;
    const sy = ((i * 613) % 1860) + 70;
    const sr = 1.2 + (i % 3) * 0.9;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(228, 196, 124, 0.58)' : 'rgba(251, 249, 245, 0.42)';
    ctx.fill();
  }

  // Double cadre en or ancien
  ctx.strokeStyle = 'rgba(201, 164, 92, 0.65)';
  ctx.lineWidth = 3;
  ctx.strokeRect(72, 72, width - 144, height - 144);

  ctx.strokeStyle = 'rgba(228, 196, 124, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(96, 96, width - 192, height - 192);

  // Ornements d'angle fins
  const corners = [
    [96, 96, 1, 1],
    [width - 96, 96, -1, 1],
    [96, height - 96, 1, -1],
    [width - 96, height - 96, -1, -1],
  ];
  ctx.strokeStyle = 'rgba(228, 196, 124, 0.78)';
  ctx.lineWidth = 2;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 58);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 58, cy);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx + dx * 22, cy + dy * 22, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#E4C47C';
    ctx.fill();
  }

  ctx.textAlign = 'center';

  ctx.strokeStyle = 'rgba(201, 164, 92, 0.48)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 120, 315);
  ctx.lineTo(width / 2 + 120, 315);
  ctx.stroke();

  ctx.font = '500 184px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = '#E4C47C';
  ctx.fillText('2027', width / 2, 540);

  ctx.font = 'italic 46px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = '#FBF9F5';
  ctx.fillText('Pour une femme rare et lumineuse', width / 2, 680);

  ctx.font = '600 94px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = '#FBF9F5';
  ctx.fillText('Ramatoulaye Ndiaye', width / 2, 835);

  // Médaillon central doré
  ctx.beginPath();
  ctx.arc(width / 2, 1055, 62, 0, Math.PI * 2);
  const sealGrad = ctx.createRadialGradient(width / 2 - 16, 1038, 8, width / 2, 1055, 66);
  sealGrad.addColorStop(0, '#F5DFA4');
  sealGrad.addColorStop(0.5, '#C9A45C');
  sealGrad.addColorStop(1, '#7D5A21');
  ctx.fillStyle = sealGrad;
  ctx.fill();

  ctx.strokeStyle = 'rgba(74, 51, 33, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(width / 2, 1055, 50, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = '#3B2814';
  ctx.fillText('2027', width / 2, 1066);

  const lines = [
    'Que cette nouvelle année s’ouvre avec la paix,',
    'la douceur des alizés de janvier',
    'et la pureté des intentions les plus sincères.',
    '',
    'Le temps fait bien les choses quand le cœur est droit.',
    'Tu demeures une âme rare, pleine de grâce et de valeurs.',
  ];
  ctx.font = '400 38px "Lora", Georgia, serif';
  ctx.fillStyle = 'rgba(251, 249, 245, 0.9)';
  let ly = 1255;
  for (const line of lines) {
    ctx.fillText(line, width / 2, ly);
    ly += line === '' ? 34 : 62;
  }

  ctx.strokeStyle = 'rgba(201, 164, 92, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 160, 1685);
  ctx.lineTo(width / 2 + 160, 1685);
  ctx.stroke();

  ctx.font = 'italic 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = 'rgba(251, 249, 245, 0.72)';
  ctx.fillText('Avec tendresse, humilité et respect sincère.', width / 2, 1785);

  const link = document.createElement('a');
  link.download = 'Ramatoulaye-Ndiaye-2027.png';
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
