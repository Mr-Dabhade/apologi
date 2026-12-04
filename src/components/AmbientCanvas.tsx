import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  createAmbientParticles,
  createHeartBurstParticles,
  stepParticles,
  type RomanticParticle,
} from '../utils/particles';

export interface AmbientCanvasHandle {
  triggerHeartBurst: (x: number, y: number, count?: number) => void;
}

function traceHeartPath(ctx: CanvasRenderingContext2D, s: number): void {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.62);
  ctx.bezierCurveTo(-s * 1.15, -s * 0.08, -s * 1.05, -s * 1.18, 0, -s * 0.42);
  ctx.bezierCurveTo(s * 1.05, -s * 1.18, s * 1.15, -s * 0.08, 0, s * 0.62);
  ctx.closePath();
}

function drawGlowingHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  color: string,
  alpha: number,
  isBurst: boolean
): void {
  const clampedAlpha = Math.max(0, Math.min(1, alpha));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = color;

  const s = size * 0.52;
  // Soft outer luminous halo (compositor-fast, no Gaussian shadowBlur stall)
  ctx.globalAlpha = clampedAlpha * (isBurst ? 0.28 : 0.2);
  traceHeartPath(ctx, s * 1.55);
  ctx.fill();

  // Crisp glowing heart core
  ctx.globalAlpha = clampedAlpha;
  traceHeartPath(ctx, s);
  ctx.fill();
  ctx.restore();
}

function drawMote(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha: number,
  isSpark: boolean
): void {
  const clampedAlpha = Math.max(0, Math.min(1, alpha));
  ctx.save();
  ctx.fillStyle = color;

  // Soft bokeh halo
  ctx.globalAlpha = clampedAlpha * (isSpark ? 0.3 : 0.22);
  ctx.beginPath();
  ctx.arc(x, y, size * (isSpark ? 2.6 : 2.2), 0, Math.PI * 2);
  ctx.fill();

  // Luminous core
  ctx.globalAlpha = clampedAlpha;
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export const AmbientCanvas = forwardRef<AmbientCanvasHandle>(function AmbientCanvas(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<RomanticParticle[]>([]);
  const nextIdRef = useRef<number>(1000);
  const [burstCount, setBurstCount] = useState(0);

  useImperativeHandle(ref, () => ({
    triggerHeartBurst(x: number, y: number, count = 38) {
      const burst = createHeartBurstParticles(x, y, count, nextIdRef.current);
      nextIdRef.current += count + 1;
      particlesRef.current = [...particlesRef.current, ...burst];
      setBurstCount((c) => c + 1);
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ambientCount = width < 640 ? 28 : 48;
    particlesRef.current = createAmbientParticles(width, height, ambientCount);

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particlesRef.current) {
        if (p.kind === 'ambient-heart' || p.kind === 'burst-heart') {
          drawGlowingHeart(
            ctx,
            p.x,
            p.y,
            p.size,
            p.rotation,
            p.color,
            p.alpha,
            p.kind === 'burst-heart'
          );
        } else {
          drawMote(ctx, p.x, p.y, p.size, p.color, p.alpha, p.kind === 'burst-spark');
        }
      }
    };

    renderFrame();

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const elapsedMs = now - lastTime;
      const hasBurst = particlesRef.current.some(
        (p) => p.kind === 'burst-heart' || p.kind === 'burst-spark'
      );
      const minFrameMs = hasBurst ? 16 : 33;

      if (elapsedMs >= minFrameMs) {
        const dt = elapsedMs / 1000;
        lastTime = now;

        if (!reducedMotion || hasBurst) {
          particlesRef.current = stepParticles(particlesRef.current, dt, width, height);
          renderFrame();
        }
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="ambient-canvas"
      data-burst-count={burstCount}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
});
