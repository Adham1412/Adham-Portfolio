import { useEffect, useRef } from 'react';

interface GalaxyStar {
  radiusRatio: number;
  angle: number;
  speed: number;
  size: number;
  alpha: number;
  color: string;
  twinklePhase: number;
  twinkleSpeed: number;
  isSparkle: boolean;
}

interface FieldStar {
  x: number;
  y: number;
  size: number;
  alpha: number;
  color: string;
  twinklePhase: number;
  twinkleSpeed: number;
  depth: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const GALAXY_COLORS = [
  '#ffffff',
  '#e2ecff',
  '#bfd6ff',
  '#d8ccff',
  '#a5b4fc',
  '#93c5fd',
  '#fef3c7',
];

const FIELD_COLORS = ['#ffffff', '#dbeafe', '#e2e8f0', '#c7d2fe', '#fef3c7'];

function gaussianRandom(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function createNebulaLayer(size = 1200): HTMLCanvasElement {
  const offscreen = document.createElement('canvas');
  offscreen.width = size;
  offscreen.height = size;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return offscreen;

  const cx = size / 2;
  const cy = size / 2;

  // Subtle deep-indigo cosmic halo (low luminance so stars & UI stay sharp)
  const outerHalo = ctx.createRadialGradient(cx, cy, 12, cx, cy, size * 0.47);
  outerHalo.addColorStop(0, 'rgba(99, 102, 241, 0.14)');
  outerHalo.addColorStop(0.28, 'rgba(67, 56, 202, 0.08)');
  outerHalo.addColorStop(0.6, 'rgba(30, 58, 138, 0.035)');
  outerHalo.addColorStop(1, 'rgba(2, 3, 9, 0)');
  ctx.fillStyle = outerHalo;
  ctx.fillRect(0, 0, size, size);

  // Delicate spiral nebula filaments (2 main arms + 2 secondary wisps)
  const arms = 4;
  const armColors = [
    'rgba(99, 102, 241, 0.032)',
    'rgba(124, 58, 237, 0.028)',
    'rgba(56, 189, 248, 0.026)',
    'rgba(139, 92, 246, 0.022)',
  ];

  for (let arm = 0; arm < arms; arm++) {
    const baseOffset = (arm * Math.PI * 2) / arms;
    for (let i = 0; i < 64; i++) {
      const t = i / 63;
      const dist = 28 + t * (size * 0.41);
      const theta = baseOffset + t * 3.55 + gaussianRandom() * 0.08;
      const nx = cx + Math.cos(theta) * dist;
      const ny = cy + Math.sin(theta) * dist;
      const puffRadius = 22 + (1 - t * 0.45) * 44;

      const puff = ctx.createRadialGradient(nx, ny, 0, nx, ny, puffRadius);
      puff.addColorStop(0, armColors[(arm + i) % armColors.length]);
      puff.addColorStop(0.65, 'rgba(59, 130, 246, 0.008)');
      puff.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = puff;
      ctx.beginPath();
      ctx.arc(nx, ny, puffRadius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Dark cosmic dust lanes between arms for crisp Hubble-style depth
  for (let arm = 0; arm < 2; arm++) {
    const dustOffset = (arm * Math.PI) + 0.48;
    for (let i = 0; i < 38; i++) {
      const t = i / 37;
      const dist = 42 + t * (size * 0.34);
      const theta = dustOffset + t * 3.45;
      const dx = cx + Math.cos(theta) * dist;
      const dy = cy + Math.sin(theta) * dist;
      const dustR = 26 + t * 30;
      const dust = ctx.createRadialGradient(dx, dy, 0, dx, dy, dustR);
      dust.addColorStop(0, 'rgba(2, 3, 10, 0.22)');
      dust.addColorStop(1, 'rgba(2, 3, 10, 0)');
      ctx.fillStyle = dust;
      ctx.beginPath();
      ctx.arc(dx, dy, dustR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Restrained, focused galactic nucleus (never washes out white foreground text)
  const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 135);
  coreGlow.addColorStop(0, 'rgba(226, 232, 255, 0.34)');
  coreGlow.addColorStop(0.18, 'rgba(165, 180, 252, 0.18)');
  coreGlow.addColorStop(0.45, 'rgba(99, 102, 241, 0.075)');
  coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, 135, 0, Math.PI * 2);
  ctx.fill();

  return offscreen;
}

export function GalaxyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isNarrowViewport = window.innerWidth < 768;
    const nebulaLayer = createNebulaLayer(isNarrowViewport ? 720 : 1200);

    const galaxyStars: GalaxyStar[] = [];
    const arms = 4;
    const totalGalaxyStars = isNarrowViewport ? 820 : 1650;

    for (let i = 0; i < totalGalaxyStars; i++) {
      const isCoreCluster = i < (isNarrowViewport ? 160 : 310);
      const radiusRatio = isCoreCluster
        ? Math.pow(Math.random(), 1.9) * 0.22
        : 0.07 + Math.pow(Math.random(), 0.94) * 0.93;

      const arm = i % arms;
      const armBaseAngle = (arm * Math.PI * 2) / arms;
      const spiralTwist = radiusRatio * 3.65;
      const scatter = isCoreCluster
        ? Math.random() * Math.PI * 2
        : gaussianRandom() * (0.14 + radiusRatio * 0.21);

      const angle = isCoreCluster ? scatter : armBaseAngle + spiralTwist + scatter;

      // Crisp micro-pinpoint sizing (0.35px to 1.25px) for 4K sharpness
      const rand = Math.random();
      const size =
        rand > 0.988
          ? 1.15 + Math.random() * 0.35
          : rand > 0.84
            ? 0.72 + Math.random() * 0.35
            : 0.35 + Math.random() * 0.38;

      const color = isCoreCluster
        ? i % 4 === 0
          ? '#fef3c7'
          : '#e2ecff'
        : GALAXY_COLORS[Math.floor(Math.random() * GALAXY_COLORS.length)];

      galaxyStars.push({
        radiusRatio,
        angle,
        speed: (0.028 - radiusRatio * 0.015) * (0.88 + Math.random() * 0.24),
        size,
        alpha: 0.24 + Math.random() * 0.62,
        color,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.7 + Math.random() * 1.9,
        isSparkle: rand > 0.99,
      });
    }

    const fieldStarCount = isNarrowViewport ? 220 : 400;
    const fieldStars: FieldStar[] = Array.from({ length: fieldStarCount }, () => {
      const r = Math.random();
      return {
        x: Math.random(),
        y: Math.random(),
        size: r > 0.96 ? 1.05 : r > 0.72 ? 0.68 : 0.38,
        alpha: 0.2 + Math.random() * 0.58,
        color: FIELD_COLORS[Math.floor(Math.random() * FIELD_COLORS.length)],
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.5 + Math.random() * 1.6,
        depth: 0.2 + Math.random() * 0.8,
      };
    });

    const shootingStars: ShootingStar[] = [];
    let nextShootingStarAt = 3.2;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let scrollShiftY = (window.scrollY || 0) * 0.03;

    // Pre-rendered sky backdrop offscreen canvas (rebuilt only on resize, not 60x/sec)
    const skyCanvas = document.createElement('canvas');
    const skyCtx = skyCanvas.getContext('2d', { alpha: false });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const maxDpr = width < 768 ? 1.5 : 2;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      if (skyCtx) {
        skyCanvas.width = Math.max(1, Math.floor(width));
        skyCanvas.height = Math.max(1, Math.floor(height));
        const sky = skyCtx.createRadialGradient(
          width * 0.52,
          height * 0.45,
          16,
          width * 0.5,
          height * 0.5,
          Math.max(width, height) * 0.85
        );
        sky.addColorStop(0, '#050816');
        sky.addColorStop(0.5, '#02040c');
        sky.addColorStop(1, '#010206');
        skyCtx.fillStyle = sky;
        skyCtx.fillRect(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const handleScroll = () => {
      scrollShiftY = (window.scrollY || 0) * 0.03;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetPointerX = (e.clientX / Math.max(width, 1) - 0.5) * 20;
      targetPointerY = (e.clientY / Math.max(height, 1) - 0.5) * 14;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let isVisible = !document.hidden;

    const renderFrame = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      currentPointerX += (targetPointerX - currentPointerX) * 0.04;
      currentPointerY += (targetPointerY - currentPointerY) * 0.04;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Pre-rendered obsidian space backdrop (fast blit)
      if (skyCanvas.width > 0 && skyCanvas.height > 0) {
        ctx.drawImage(skyCanvas, 0, 0, width, height);
      } else {
        ctx.fillStyle = '#02040c';
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Pinpoint background deep-field stars
      for (let i = 0; i < fieldStars.length; i++) {
        const star = fieldStars[i];
        const px = (star.x * width - currentPointerX * star.depth * 0.4 + width) % width;
        const py =
          (star.y * height -
            (scrollShiftY * star.depth * 0.35 + currentPointerY * star.depth * 0.4) +
            height * 10) %
          height;

        const twinkle =
          0.65 + 0.35 * Math.sin(elapsed * star.twinkleSpeed + star.twinklePhase);
        ctx.globalAlpha = star.alpha * twinkle;
        ctx.fillStyle = star.color;

        const d = star.size <= 0.72 ? star.size * 1.5 : star.size * 1.7;
        ctx.fillRect(px - d * 0.5, py - d * 0.5, d, d);
      }
      ctx.globalAlpha = 1;

      // 3. Tilted rotating spiral galaxy (crisp filaments + pinpoint stars)
      const galaxyCenterX = width * 0.52 - currentPointerX * 0.65;
      const galaxyCenterY =
        height * 0.48 - currentPointerY * 0.65 - Math.min(scrollShiftY * 0.4, 80);
      const galaxyRadius = Math.max(Math.min(width, height) * 0.64, 340);
      const tiltAngle = -0.34;
      const perspectiveY = 0.56;
      const globalSpin = elapsed * 0.018;

      ctx.save();
      ctx.translate(galaxyCenterX, galaxyCenterY);
      ctx.rotate(tiltAngle);
      ctx.scale(1, perspectiveY);

      // Subtle pre-rendered nebula arms (normal blending, never washed-out white)
      ctx.save();
      ctx.rotate(globalSpin);
      ctx.globalAlpha = 0.78;
      const nebulaDrawSize = galaxyRadius * 2.15;
      ctx.drawImage(
        nebulaLayer,
        -nebulaDrawSize / 2,
        -nebulaDrawSize / 2,
        nebulaDrawSize,
        nebulaDrawSize
      );
      ctx.restore();

      // Razor-sharp spiral arm pinpoint stars
      for (let i = 0; i < galaxyStars.length; i++) {
        const star = galaxyStars[i];
        const currentAngle = star.angle + elapsed * star.speed;
        const dist = star.radiusRatio * galaxyRadius;
        const sx = Math.cos(currentAngle) * dist;
        const sy = Math.sin(currentAngle) * dist;

        const twinkle =
          0.68 + 0.32 * Math.sin(elapsed * star.twinkleSpeed + star.twinklePhase);
        ctx.globalAlpha = star.alpha * twinkle;
        ctx.fillStyle = star.color;

        if (star.size <= 1.12) {
          const d = star.size * 1.5;
          ctx.fillRect(sx - d * 0.5, sy - d * 0.5, d, d);
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // Sharp thin 4-point optical diffraction glint on rare hero stars only
        if (star.isSparkle) {
          const flareLen = star.size * 5.2;
          ctx.strokeStyle = star.color;
          ctx.lineWidth = 0.55;
          ctx.globalAlpha = star.alpha * twinkle * 0.55;
          ctx.beginPath();
          ctx.moveTo(sx - flareLen, sy);
          ctx.lineTo(sx + flareLen, sy);
          ctx.moveTo(sx, sy - flareLen / perspectiveY);
          ctx.lineTo(sx, sy + flareLen / perspectiveY);
          ctx.stroke();
        }
      }
      ctx.restore();
      ctx.globalAlpha = 1;

      // 4. Fine, razor-sharp shooting stars
      if (!prefersReducedMotion) {
        if (elapsed >= nextShootingStarAt && shootingStars.length < 1) {
          nextShootingStarAt = elapsed + 4.2 + Math.random() * 5.2;
          const startFromRight = Math.random() > 0.4;
          shootingStars.push({
            x: startFromRight ? width * (0.55 + Math.random() * 0.42) : width * Math.random() * 0.42,
            y: Math.random() * height * 0.38,
            vx: startFromRight ? -(460 + Math.random() * 220) : 460 + Math.random() * 220,
            vy: 185 + Math.random() * 130,
            length: 75 + Math.random() * 55,
            life: 0,
            maxLife: 0.65 + Math.random() * 0.3,
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const meteor = shootingStars[i];
          meteor.life += dt;
          if (meteor.life >= meteor.maxLife) {
            shootingStars.splice(i, 1);
            continue;
          }
          meteor.x += meteor.vx * dt;
          meteor.y += meteor.vy * dt;

          const progress = meteor.life / meteor.maxLife;
          const fade = Math.sin(progress * Math.PI);
          const speedMag = Math.hypot(meteor.vx, meteor.vy);
          const tailX = meteor.x - (meteor.vx / speedMag) * meteor.length;
          const tailY = meteor.y - (meteor.vy / speedMag) * meteor.length;

          const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${0.65 * fade})`);
          grad.addColorStop(0.35, `rgba(165, 180, 252, ${0.28 * fade})`);
          grad.addColorStop(1, 'rgba(165, 180, 252, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && !prefersReducedMotion && rafId === 0) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none block will-change-transform"
    />
  );
}
