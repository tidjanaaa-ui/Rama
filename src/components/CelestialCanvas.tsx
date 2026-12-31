import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import { drawPhotorealMoon } from '../lib/moonRenderer';

export interface CelestialCanvasHandle {
  burstAt: (x: number, y: number, opts?: { count?: number; withPetals?: boolean; goldHeavy?: boolean }) => void;
  sideCelebration: () => void;
  petalShower: (count?: number) => void;
  launchLantern: (fromX?: number, fromY?: number) => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  harmonics: number;
  color: string;
  bright: boolean;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  trail: Array<{ x: number; y: number }>;
  goldHeavy: boolean;
  withPetals: boolean;
  count: number;
}

interface Spark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  drag: number;
  gravity: number;
  twinkleOffset: number;
  willow: boolean;
}

interface Flash {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  radius: number;
  warm: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

interface CloudWisp {
  x: number;
  y: number;
  rx: number;
  ry: number;
  speed: number;
  alpha: number;
  lobes: Array<{ ox: number; oy: number; sr: number }>;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  tumble: number;
  vTumble: number;
  w: number;
  h: number;
  swayPhase: number;
  life: number;
  maxLife: number;
  color: string;
  highlight: string;
  isGoldLeaf: boolean;
}

interface Lantern {
  x: number;
  y: number;
  vy: number;
  swayPhase: number;
  scale: number;
  life: number;
  maxLife: number;
}

const MAX_SPARKS = 340;
const MAX_ROCKETS = 6;
const MAX_FLASHES = 6;
const MAX_PETALS = 90;
const MAX_LANTERNS = 14;
const MAX_SHOOTING = 2;

const STAR_PALETTE = [
  '251, 249, 245',
  '232, 210, 162',
  '208, 224, 250',
  '248, 226, 186',
];

const GOLD_SPARK_COLORS = ['#FFF6DC', '#F3D88E', '#DFB660', '#C9A45C'];
const FESTIVE_SPARK_COLORS = ['#FFF5DA', '#EAC676', '#E8B6AB', '#DC8692', '#BE5A6A'];

const PETAL_STYLES = [
  { color: '#8E3443', highlight: '#C25B6B' },
  { color: '#A94454', highlight: '#D67C89' },
  { color: '#DEC1B9', highlight: '#F7E7E2' },
  { color: '#EFE2DB', highlight: '#FFFBF9' },
];

// Grande lune photoréaliste ancrée dans le haut du ciel ouvert
function drawRealisticMoon(ctx: CanvasRenderingContext2D, w: number, h: number, timeSec: number) {
  const isMobile = w < 640;
  const radius = isMobile ? Math.min(48, Math.max(40, w * 0.11)) : Math.min(82, Math.max(62, w * 0.056));
  const cx = isMobile ? w - radius - 26 : Math.min(w - radius - 98, w * 0.855);
  const cy = isMobile ? Math.max(radius + 118, h * 0.21) : Math.max(radius + 84, h * 0.2);

  drawPhotorealMoon(ctx, cx, cy, radius, timeSec);
}

interface Props {
  showStars: boolean;
  ambientFireworks: boolean;
  actMode: 'arrival' | 'revelation' | 'editorial';
}

export const CelestialCanvas = forwardRef<CelestialCanvasHandle, Props>(
  function CelestialCanvas({ showStars, ambientFireworks, actMode }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const propsRef = useRef({ showStars, ambientFireworks, actMode });
    propsRef.current = { showStars, ambientFireworks, actMode };

    const stateRef = useRef<{
      stars: Star[];
      rockets: Rocket[];
      sparks: Spark[];
      flashes: Flash[];
      shootingStars: ShootingStar[];
      clouds: CloudWisp[];
      petals: Petal[];
      lanterns: Lantern[];
      width: number;
      height: number;
      lastLaunchAt: number;
      lastShootingAt: number;
      bootedAt: number;
      didIntroBurst: boolean;
    }>({
      stars: [],
      rockets: [],
      sparks: [],
      flashes: [],
      shootingStars: [],
      clouds: [],
      petals: [],
      lanterns: [],
      width: 0,
      height: 0,
      lastLaunchAt: 0,
      lastShootingAt: 0,
      bootedAt: 0,
      didIntroBurst: false,
    });
    const timersRef = useRef<number[]>([]);

    const addBurst = (
      x: number,
      y: number,
      opts?: { count?: number; withPetals?: boolean; goldHeavy?: boolean }
    ) => {
      const s = stateRef.current;
      const count = Math.min(opts?.count ?? 40, 56);
      const isWillow = opts?.goldHeavy ?? Math.random() > 0.4;
      const palette = opts?.goldHeavy ? GOLD_SPARK_COLORS : FESTIVE_SPARK_COLORS;

      if (s.flashes.length >= MAX_FLASHES) s.flashes.shift();
      s.flashes.push({
        x,
        y,
        life: 0,
        maxLife: 22,
        radius: isWillow ? 84 : 66,
        warm: opts?.goldHeavy ?? true,
      });

      for (let i = 0; i < count; i++) {
        if (s.sparks.length >= MAX_SPARKS) {
          s.sparks.shift();
        }
        const ring = i < count * 0.72 ? 1 : 0.56;
        const outerCount = Math.ceil(count * 0.72);
        const baseAngle = (Math.PI * 2 * (i % outerCount)) / outerCount;
        const angle = baseAngle + (Math.random() - 0.5) * 0.14;
        const speed = (1.75 + Math.random() * 2.35) * ring;
        const color = palette[i % palette.length];
        s.sparks.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.28,
          life: 0,
          maxLife: isWillow ? 82 + Math.random() * 52 : 60 + Math.random() * 34,
          size: (isWillow ? 1.6 : 1.8) + Math.random() * 1.15,
          color,
          drag: isWillow ? 0.968 : 0.958,
          gravity: isWillow ? 0.036 : 0.028,
          twinkleOffset: Math.random() * Math.PI * 2,
          willow: isWillow,
        });
      }

      if (opts?.withPetals) {
        const petalCount = 12;
        for (let i = 0; i < petalCount; i++) {
          if (s.petals.length >= MAX_PETALS) s.petals.shift();
          const isGoldLeaf = i % 4 === 0;
          const style = PETAL_STYLES[i % PETAL_STYLES.length];
          s.petals.push({
            x: x + (Math.random() - 0.5) * 68,
            y: y + (Math.random() - 0.5) * 32,
            vx: (Math.random() - 0.5) * 1.35,
            vy: 0.45 + Math.random() * 1.0,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.04,
            tumble: Math.random() * Math.PI * 2,
            vTumble: 0.025 + Math.random() * 0.03,
            w: isGoldLeaf ? 7 + Math.random() * 5 : 10 + Math.random() * 6,
            h: isGoldLeaf ? 5 + Math.random() * 4 : 6.5 + Math.random() * 4.5,
            swayPhase: Math.random() * Math.PI * 2,
            life: 0,
            maxLife: 200 + Math.random() * 130,
            color: isGoldLeaf ? '#D8B15B' : style.color,
            highlight: isGoldLeaf ? '#FFF0C2' : style.highlight,
            isGoldLeaf,
          });
        }
      }
    };

    const launchRocket = (
      startX: number,
      targetY: number,
      opts?: { count?: number; withPetals?: boolean; goldHeavy?: boolean }
    ) => {
      const s = stateRef.current;
      const h = s.height || window.innerHeight;
      if (s.rockets.length >= MAX_ROCKETS) return;
      const drift = (Math.random() - 0.5) * 0.9;
      const speedY = Math.sqrt(Math.max(8, 2 * 0.085 * (h - targetY))) * -0.98;
      s.rockets.push({
        x: startX,
        y: h + 10,
        vx: drift,
        vy: Math.max(-13.2, Math.min(-7.5, speedY)),
        targetY,
        trail: [],
        goldHeavy: opts?.goldHeavy ?? true,
        withPetals: opts?.withPetals ?? false,
        count: opts?.count ?? 42,
      });
    };

    const addPetalShower = (count = 26) => {
      const s = stateRef.current;
      const w = s.width || window.innerWidth;
      const safeCount = Math.min(count, 42);
      for (let i = 0; i < safeCount; i++) {
        if (s.petals.length >= MAX_PETALS) s.petals.shift();
        const isGoldLeaf = i % 3 === 0;
        const style = PETAL_STYLES[i % PETAL_STYLES.length];
        s.petals.push({
          x: Math.random() * w,
          y: -20 - Math.random() * 200,
          vx: (Math.random() - 0.5) * 0.85,
          vy: 0.78 + Math.random() * 1.25,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.036,
          tumble: Math.random() * Math.PI * 2,
          vTumble: 0.022 + Math.random() * 0.03,
          w: isGoldLeaf ? 7 + Math.random() * 5 : 10 + Math.random() * 7,
          h: isGoldLeaf ? 5 + Math.random() * 4 : 7 + Math.random() * 4.5,
          swayPhase: Math.random() * Math.PI * 2,
          life: 0,
          maxLife: 250 + Math.random() * 160,
          color: isGoldLeaf ? '#DCBA6A' : style.color,
          highlight: isGoldLeaf ? '#FFF2CB' : style.highlight,
          isGoldLeaf,
        });
      }
    };

    const addLantern = (fromX?: number, fromY?: number) => {
      const s = stateRef.current;
      const w = s.width || window.innerWidth;
      const h = s.height || window.innerHeight;
      if (s.lanterns.length >= MAX_LANTERNS) s.lanterns.shift();
      s.lanterns.push({
        x: fromX ?? w * (0.28 + Math.random() * 0.44),
        y: fromY ?? h * 0.85,
        vy: 0.72 + Math.random() * 0.42,
        swayPhase: Math.random() * Math.PI * 2,
        scale: 0.85 + Math.random() * 0.35,
        life: 0,
        maxLife: 430,
      });
    };

    const spawnShootingStar = () => {
      const s = stateRef.current;
      if (s.shootingStars.length >= MAX_SHOOTING) return;
      const w = s.width || window.innerWidth;
      const h = s.height || window.innerHeight;
      const fromRight = Math.random() > 0.35;
      const startX = fromRight ? w * (0.4 + Math.random() * 0.5) : w * (0.06 + Math.random() * 0.35);
      const startY = h * (0.05 + Math.random() * 0.24);
      const angle = fromRight ? Math.PI * (0.76 + Math.random() * 0.14) : Math.PI * (0.1 + Math.random() * 0.14);
      const speed = 7.8 + Math.random() * 4.5;
      s.shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 38 + Math.random() * 20,
        length: 105 + Math.random() * 70,
      });
    };

    useImperativeHandle(ref, () => ({
      burstAt: (x, y, opts) => addBurst(x, y, opts),
      sideCelebration: () => {
        const w = stateRef.current.width || window.innerWidth;
        const h = stateRef.current.height || window.innerHeight;
        launchRocket(w * 0.14, h * 0.24, { count: 48, withPetals: true, goldHeavy: true });
        launchRocket(w * 0.86, h * 0.24, { count: 48, withPetals: true, goldHeavy: true });
        const t1 = window.setTimeout(() => {
          launchRocket(w * 0.24, h * 0.16, { count: 40, withPetals: true, goldHeavy: false });
          launchRocket(w * 0.76, h * 0.16, { count: 40, withPetals: true, goldHeavy: false });
        }, 360);
        const t2 = window.setTimeout(() => {
          addBurst(w * 0.12, h * 0.44, { count: 36, withPetals: true, goldHeavy: true });
          addBurst(w * 0.88, h * 0.44, { count: 36, withPetals: true, goldHeavy: true });
        }, 760);
        timersRef.current.push(t1, t2);
        addPetalShower(36);
      },
      petalShower: (count = 28) => addPetalShower(count),
      launchLantern: (fromX, fromY) => addLantern(fromX, fromY),
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      let rafId = 0;
      let running = true;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const s = stateRef.current;
        s.width = w;
        s.height = h;

        const starCount = Math.min(220, Math.floor((w * h) / 6200));
        s.stars = Array.from({ length: starCount }, (_, i) => {
          const isBright = i % 14 === 0;
          const isMid = i % 4 === 0;
          return {
            x: Math.random() * w,
            y: Math.random() * h * 0.96,
            r: isBright ? 1.7 + Math.random() * 0.9 : isMid ? 1.0 + Math.random() * 0.55 : 0.45 + Math.random() * 0.48,
            phase: (i * 1.91) % (Math.PI * 2),
            speed: 0.015 + Math.random() * 0.03,
            harmonics: 0.45 + (i % 4) * 0.22,
            color: STAR_PALETTE[i % STAR_PALETTE.length],
            bright: isBright,
          };
        });

        // Nuages nocturnes doux multi-lobes éclairés par la lune
        s.clouds = [
          {
            x: w * 0.16,
            y: h * 0.26,
            rx: w * 0.24,
            ry: h * 0.06,
            speed: 0.18,
            alpha: 0.065,
            lobes: [
              { ox: -0.35, oy: 0.08, sr: 0.68 },
              { ox: 0.0, oy: -0.08, sr: 0.9 },
              { ox: 0.36, oy: 0.1, sr: 0.7 },
            ],
          },
          {
            x: w * 0.72,
            y: h * 0.32,
            rx: w * 0.22,
            ry: h * 0.055,
            speed: 0.12,
            alpha: 0.058,
            lobes: [
              { ox: -0.32, oy: 0.06, sr: 0.72 },
              { ox: 0.05, oy: -0.06, sr: 0.88 },
              { ox: 0.38, oy: 0.12, sr: 0.65 },
            ],
          },
          {
            x: w * 0.48,
            y: h * 0.15,
            rx: w * 0.26,
            ry: h * 0.048,
            speed: 0.09,
            alpha: 0.048,
            lobes: [
              { ox: -0.36, oy: 0.04, sr: 0.7 },
              { ox: 0.0, oy: -0.04, sr: 0.92 },
              { ox: 0.34, oy: 0.08, sr: 0.62 },
            ],
          },
        ];
      };

      resize();
      window.addEventListener('resize', resize, { passive: true });

      const onVisibility = () => {
        if (document.hidden) {
          running = false;
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        } else if (!running) {
          running = true;
          rafId = window.requestAnimationFrame(tick);
        }
      };
      document.addEventListener('visibilitychange', onVisibility);

      let frame = 0;
      const tick = (now: number) => {
        if (!running) return;
        frame += 1;
        const timeSec = now * 0.001;

        const { showStars: drawStars, ambientFireworks: autoFire, actMode: mode } = propsRef.current;
        const s = stateRef.current;
        const w = s.width;
        const h = s.height;

        if (s.bootedAt === 0) {
          s.bootedAt = now;
          s.lastLaunchAt = now - 2200;
          s.lastShootingAt = now - 3800;
        }

        // Lancement immédiat de deux fusées discrètes à l'ouverture
        if (!s.didIntroBurst && autoFire && !reducedMotion && now - s.bootedAt > 350) {
          s.didIntroBurst = true;
          launchRocket(w * 0.15, h * 0.26, { count: 38, goldHeavy: true, withPetals: false });
          const tIntro = window.setTimeout(() => {
            launchRocket(w * 0.82, h * 0.34, { count: 34, goldHeavy: false, withPetals: false });
          }, 700);
          timersRef.current.push(tIntro);
        }

        ctx.clearRect(0, 0, w, h);

        if (drawStars) {
          // Voie lactée feutrée traversant le ciel en diagonale
          ctx.save();
          ctx.translate(w * 0.5, h * 0.34);
          ctx.rotate(-0.32);
          const milky = ctx.createLinearGradient(-w * 0.72, 0, w * 0.72, 0);
          milky.addColorStop(0, 'rgba(130, 152, 204, 0)');
          milky.addColorStop(0.28, 'rgba(148, 172, 224, 0.075)');
          milky.addColorStop(0.5, 'rgba(224, 210, 178, 0.085)');
          milky.addColorStop(0.72, 'rgba(142, 166, 218, 0.07)');
          milky.addColorStop(1, 'rgba(130, 152, 204, 0)');
          ctx.fillStyle = milky;
          ctx.fillRect(-w * 0.72, -h * 0.16, w * 1.44, h * 0.32);
          ctx.restore();

          // Étoiles scintillantes multi-profondeur
          for (let i = 0; i < s.stars.length; i++) {
            const st = s.stars[i];
            const wave = reducedMotion
              ? 0.78
              : 0.38 +
                0.42 * Math.sin(frame * st.speed + st.phase) +
                0.22 * Math.sin(frame * st.speed * 2.3 + st.harmonics * 5);
            const alpha = Math.max(0.16, Math.min(1, wave));

            if (st.bright) {
              const g = ctx.createRadialGradient(st.x, st.y, 0.2, st.x, st.y, st.r * 5.8);
              g.addColorStop(0, `rgba(${st.color}, ${alpha * 0.75})`);
              g.addColorStop(0.45, `rgba(${st.color}, ${alpha * 0.2})`);
              g.addColorStop(1, `rgba(${st.color}, 0)`);
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(st.x, st.y, st.r * 5.8, 0, Math.PI * 2);
              ctx.fill();

              ctx.strokeStyle = `rgba(${st.color}, ${alpha * 0.5})`;
              ctx.lineWidth = 0.75;
              ctx.beginPath();
              ctx.moveTo(st.x - st.r * 4.4, st.y);
              ctx.lineTo(st.x + st.r * 4.4, st.y);
              ctx.moveTo(st.x, st.y - st.r * 4.4);
              ctx.lineTo(st.x, st.y + st.r * 4.4);
              ctx.stroke();
            }

            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${st.color}, ${alpha * 0.94})`;
            ctx.fill();
          }

          // Grande lune réaliste ancrée en haut à droite (jamais cachée)
          drawRealisticMoon(ctx, w, h, timeSec);

          // Nuages nocturnes délicats passant sous la lumière lunaire
          if (!reducedMotion) {
            for (const c of s.clouds) {
              c.x += c.speed;
              if (c.x - c.rx * 1.4 > w + 40) {
                c.x = -c.rx * 1.4;
              }
              for (const lobe of c.lobes) {
                const lx = c.x + lobe.ox * c.rx;
                const ly = c.y + lobe.oy * c.ry;
                const lrx = c.rx * lobe.sr;
                const lry = c.ry * lobe.sr;
                ctx.save();
                ctx.translate(lx, ly);
                ctx.scale(1, lry / lrx);
                const cg = ctx.createRadialGradient(0, 0, lrx * 0.08, 0, 0, lrx);
                cg.addColorStop(0, `rgba(186, 198, 228, ${c.alpha})`);
                cg.addColorStop(0.55, `rgba(128, 146, 186, ${c.alpha * 0.48})`);
                cg.addColorStop(1, 'rgba(13, 18, 33, 0)');
                ctx.fillStyle = cg;
                ctx.beginPath();
                ctx.arc(0, 0, lrx, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              }
            }
          }

          // Étoiles filantes régulières
          if (!reducedMotion && now - s.lastShootingAt > 4400) {
            s.lastShootingAt = now + Math.random() * 1800;
            spawnShootingStar();
          }
          for (let i = s.shootingStars.length - 1; i >= 0; i--) {
            const ss = s.shootingStars[i];
            ss.life += 1;
            if (ss.life >= ss.maxLife) {
              s.shootingStars.splice(i, 1);
              continue;
            }
            ss.x += ss.vx;
            ss.y += ss.vy;
            const prog = ss.life / ss.maxLife;
            const alpha = Math.sin(prog * Math.PI) * 0.96;
            const mag = Math.hypot(ss.vx, ss.vy) || 1;
            const tx = ss.x - (ss.vx / mag) * ss.length;
            const ty = ss.y - (ss.vy / mag) * ss.length;
            const grad = ctx.createLinearGradient(ss.x, ss.y, tx, ty);
            grad.addColorStop(0, `rgba(255, 252, 238, ${alpha})`);
            grad.addColorStop(0.3, `rgba(232, 200, 132, ${alpha * 0.56})`);
            grad.addColorStop(1, 'rgba(232, 200, 132, 0)');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.9;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(ss.x, ss.y);
            ctx.lineTo(tx, ty);
            ctx.stroke();

            ctx.fillStyle = `rgba(255, 253, 244, ${alpha})`;
            ctx.beginPath();
            ctx.arc(ss.x, ss.y, 2.0, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Lancements automatiques réalistes sur les côtés
        if (autoFire && !reducedMotion) {
          const interval = mode === 'revelation' ? 1900 : 3000;
          if (now - s.lastLaunchAt > interval) {
            s.lastLaunchAt = now;
            const side = frame % 2 === 0 ? 0.12 + Math.random() * 0.14 : 0.72 + Math.random() * 0.16;
            const targetY = h * (0.18 + Math.random() * 0.22);
            launchRocket(w * side, targetY, {
              count: mode === 'revelation' ? 44 : 36,
              goldHeavy: frame % 3 !== 0,
              withPetals: false,
            });
          }
        }

        // Fusées ascendantes avec traînée dorée
        for (let i = s.rockets.length - 1; i >= 0; i--) {
          const r = s.rockets[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 12) r.trail.shift();

          r.x += r.vx;
          r.y += r.vy;
          r.vy += 0.085;

          if (r.trail.length > 1) {
            ctx.save();
            for (let t = 1; t < r.trail.length; t++) {
              const alpha = (t / r.trail.length) * 0.75;
              ctx.strokeStyle = `rgba(248, 220, 148, ${alpha})`;
              ctx.lineWidth = (t / r.trail.length) * 2.4;
              ctx.beginPath();
              ctx.moveTo(r.trail[t - 1].x, r.trail[t - 1].y);
              ctx.lineTo(r.trail[t].x, r.trail[t].y);
              ctx.stroke();
            }
            ctx.fillStyle = '#FFF9E4';
            ctx.beginPath();
            ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          if (r.vy >= -0.5 || r.y <= r.targetY) {
            addBurst(r.x, r.y, {
              count: r.count,
              withPetals: r.withPetals,
              goldHeavy: r.goldHeavy,
            });
            s.rockets.splice(i, 1);
          }
        }

        // Éclats lumineux de détonation
        for (let i = s.flashes.length - 1; i >= 0; i--) {
          const fl = s.flashes[i];
          fl.life += 1;
          if (fl.life >= fl.maxLife) {
            s.flashes.splice(i, 1);
            continue;
          }
          const alpha = Math.pow(1 - fl.life / fl.maxLife, 2) * 0.48;
          const g = ctx.createRadialGradient(fl.x, fl.y, 2, fl.x, fl.y, fl.radius);
          g.addColorStop(0, fl.warm ? `rgba(255, 246, 210, ${alpha})` : `rgba(248, 208, 212, ${alpha})`);
          g.addColorStop(1, 'rgba(255, 246, 210, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(fl.x, fl.y, fl.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Étincelles fuselées avec scintillement réaliste
        for (let i = s.sparks.length - 1; i >= 0; i--) {
          const sp = s.sparks[i];
          sp.life += 1;
          if (sp.life >= sp.maxLife) {
            s.sparks.splice(i, 1);
            continue;
          }
          sp.prevX = sp.x;
          sp.prevY = sp.y;
          sp.vx *= sp.drag;
          sp.vy = sp.vy * sp.drag + sp.gravity;
          sp.x += sp.vx;
          sp.y += sp.vy;

          const ratio = sp.life / sp.maxLife;
          const baseAlpha = Math.pow(1 - ratio, 1.32);
          const flicker = ratio > 0.52 ? 0.55 + 0.45 * Math.sin(sp.life * 1.45 + sp.twinkleOffset) : 1;
          const alpha = baseAlpha * flicker;

          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.strokeStyle = sp.color;
          ctx.lineWidth = sp.size * (0.48 + (1 - ratio) * 0.72);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(
            sp.prevX - sp.vx * (sp.willow ? 2.6 : 1.85),
            sp.prevY - sp.vy * (sp.willow ? 2.6 : 1.85)
          );
          ctx.lineTo(sp.x, sp.y);
          ctx.stroke();

          ctx.fillStyle = '#FFFBEF';
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 0.44, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Pétales organiques 3D & feuilles d'or
        for (let i = s.petals.length - 1; i >= 0; i--) {
          const p = s.petals[i];
          p.life += 1;
          if (p.life >= p.maxLife || p.y > h + 45) {
            s.petals.splice(i, 1);
            continue;
          }
          p.swayPhase += 0.026;
          p.tumble += p.vTumble;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.52;
          p.y += p.vy;
          p.rot += p.vRot;

          const fadeIn = Math.min(1, p.life / 18);
          const fadeOut = Math.min(1, (p.maxLife - p.life) / 48);
          const alpha = Math.min(fadeIn, fadeOut) * (p.isGoldLeaf ? 0.88 : 0.82);
          const scaleX = 0.35 + Math.abs(Math.cos(p.tumble)) * 0.65;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(scaleX, 1);
          ctx.globalAlpha = alpha;

          if (p.isGoldLeaf) {
            const glint = Math.abs(Math.sin(p.tumble * 1.4));
            ctx.fillStyle = glint > 0.65 ? p.highlight : p.color;
            ctx.beginPath();
            ctx.moveTo(-p.w * 0.5, -p.h * 0.1);
            ctx.lineTo(0, -p.h * 0.65);
            ctx.lineTo(p.w * 0.58, 0.05);
            ctx.lineTo(0.15, p.h * 0.62);
            ctx.closePath();
            ctx.fill();
          } else {
            const pg = ctx.createLinearGradient(-p.w * 0.5, -p.h * 0.5, p.w * 0.5, p.h * 0.5);
            pg.addColorStop(0, p.highlight);
            pg.addColorStop(1, p.color);
            ctx.fillStyle = pg;
            ctx.beginPath();
            ctx.moveTo(0, -p.h * 0.62);
            ctx.bezierCurveTo(p.w * 0.72, -p.h * 0.48, p.w * 0.74, p.h * 0.5, 0, p.h * 0.62);
            ctx.bezierCurveTo(-p.w * 0.74, p.h * 0.5, -p.w * 0.72, -p.h * 0.48, 0, -p.h * 0.62);
            ctx.fill();
          }
          ctx.restore();
        }

        // Lanternes célestes
        for (let i = s.lanterns.length - 1; i >= 0; i--) {
          const l = s.lanterns[i];
          l.life += 1;
          if (l.life >= l.maxLife || l.y < -80) {
            s.lanterns.splice(i, 1);
            continue;
          }
          l.swayPhase += 0.016;
          l.x += Math.sin(l.swayPhase) * 0.42;
          l.y -= l.vy;
          const alpha = Math.min(1, l.life / 24) * Math.min(1, (l.maxLife - l.life) / 60);

          ctx.save();
          ctx.translate(l.x, l.y);
          ctx.scale(l.scale, l.scale);
          ctx.globalAlpha = alpha;

          const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 42);
          halo.addColorStop(0, 'rgba(255, 224, 152, 0.72)');
          halo.addColorStop(0.45, 'rgba(201, 164, 92, 0.24)');
          halo.addColorStop(1, 'rgba(201, 164, 92, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, 42, 0, Math.PI * 2);
          ctx.fill();

          const body = ctx.createLinearGradient(0, -14, 0, 14);
          body.addColorStop(0, '#FFF5D6');
          body.addColorStop(0.6, '#E6B966');
          body.addColorStop(1, '#B87E2E');
          ctx.fillStyle = body;
          ctx.beginPath();
          ctx.moveTo(-10, -12);
          ctx.quadraticCurveTo(0, -16, 10, -12);
          ctx.lineTo(8, 12);
          ctx.quadraticCurveTo(0, 14, -8, 12);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);

      return () => {
        running = false;
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVisibility);
        if (rafId) {
          window.cancelAnimationFrame(rafId);
        }
        for (const id of timersRef.current) {
          window.clearTimeout(id);
        }
        timersRef.current = [];
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 ${
          actMode === 'editorial' ? 'z-30' : 'z-[2]'
        }`}
      />
    );
  }
);
