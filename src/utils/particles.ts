export type ParticleKind = 'mote' | 'ambient-heart' | 'burst-heart' | 'burst-spark';

export interface RomanticParticle {
  id: number;
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  color: string;
  phase: number;
  phaseSpeed: number;
  rotation: number;
  rotationSpeed: number;
  life: number;
  maxLife: number;
}

const AMBIENT_COLORS = [
  '#f3a6b8', // soft blush pink
  '#e8c38a', // warm champagne gold
  '#c996d9', // dusty amethyst lavender
  '#f7d2dc', // pale petal rose
] as const;

const BURST_COLORS = [
  '#f5b0c1',
  '#f1cf95',
  '#e586a5',
  '#fbe3c0',
  '#d79ce8',
] as const;

export function createAmbientParticles(
  width: number,
  height: number,
  count: number,
  rng: () => number = Math.random
): RomanticParticle[] {
  const safeW = Math.max(width, 320);
  const safeH = Math.max(height, 480);
  const particles: RomanticParticle[] = [];

  for (let i = 0; i < count; i += 1) {
    const isHeart = i % 4 === 0;
    const baseAlpha = isHeart ? 0.14 + rng() * 0.22 : 0.16 + rng() * 0.34;
    particles.push({
      id: i,
      kind: isHeart ? 'ambient-heart' : 'mote',
      x: rng() * safeW,
      y: rng() * safeH,
      vx: (rng() - 0.5) * 8,
      vy: -(isHeart ? 12 + rng() * 16 : 6 + rng() * 14),
      size: isHeart ? 7 + rng() * 10 : 1.3 + rng() * 2.4,
      alpha: baseAlpha,
      baseAlpha,
      color: AMBIENT_COLORS[Math.floor(rng() * AMBIENT_COLORS.length)],
      phase: rng() * Math.PI * 2,
      phaseSpeed: 0.6 + rng() * 1.1,
      rotation: (rng() - 0.5) * 0.4,
      rotationSpeed: (rng() - 0.5) * 0.22,
      life: 0,
      maxLife: Number.POSITIVE_INFINITY,
    });
  }

  return particles;
}

export function createHeartBurstParticles(
  originX: number,
  originY: number,
  count: number = 34,
  startId: number = 1000,
  rng: () => number = Math.random
): RomanticParticle[] {
  const burst: RomanticParticle[] = [];

  for (let i = 0; i < count; i += 1) {
    const isHeart = i < Math.ceil(count * 0.62);
    // Bias slightly upward for a poetic, uplifting bloom
    const angle = (Math.PI * 2 * i) / count + (rng() - 0.5) * 0.35;
    const speed = isHeart ? 70 + rng() * 150 : 95 + rng() * 185;
    const maxLife = isHeart ? 1.7 + rng() * 1.1 : 1.1 + rng() * 0.8;
    const baseAlpha = isHeart ? 0.88 : 0.92;

    burst.push({
      id: startId + i,
      kind: isHeart ? 'burst-heart' : 'burst-spark',
      x: originX + (rng() - 0.5) * 18,
      y: originY + (rng() - 0.5) * 10,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (48 + rng() * 55),
      size: isHeart ? 8 + rng() * 11 : 1.8 + rng() * 2.6,
      alpha: baseAlpha,
      baseAlpha,
      color: BURST_COLORS[Math.floor(rng() * BURST_COLORS.length)],
      phase: rng() * Math.PI * 2,
      phaseSpeed: 2.2 + rng() * 1.8,
      rotation: (rng() - 0.5) * 0.65,
      rotationSpeed: (rng() - 0.5) * 1.4,
      life: 0,
      maxLife,
    });
  }

  return burst;
}

/**
 * Pure simulation step for both persistent ambient particles and finite burst particles.
 * Clamps dt to avoid jumps when returning from background tabs.
 */
export function stepParticles(
  particles: readonly RomanticParticle[],
  dtSeconds: number,
  width: number,
  height: number
): RomanticParticle[] {
  const dt = Math.max(0, Math.min(dtSeconds, 0.05));
  const safeW = Math.max(width, 320);
  const safeH = Math.max(height, 480);
  const next: RomanticParticle[] = [];

  for (const p of particles) {
    const phase = p.phase + p.phaseSpeed * dt;
    const isBurst = p.kind === 'burst-heart' || p.kind === 'burst-spark';

    if (isBurst) {
      const life = p.life + dt;
      if (life >= p.maxLife) {
        continue;
      }
      const progress = life / p.maxLife;
      const drag = Math.pow(0.24, dt);
      const vx = p.vx * drag + Math.sin(phase) * 8 * dt;
      // Gentle buoyancy upward as radial momentum settles
      const vy = p.vy * drag - 18 * dt;
      const alpha = p.baseAlpha * Math.pow(1 - progress, 1.45);

      next.push({
        ...p,
        x: p.x + vx * dt,
        y: p.y + vy * dt,
        vx,
        vy,
        phase,
        rotation: p.rotation + p.rotationSpeed * dt,
        life,
        alpha,
      });
    } else {
      let x = p.x + (p.vx + Math.sin(phase) * 10) * dt;
      let y = p.y + p.vy * dt;

      if (y < -28) {
        y = safeH + 24;
      }
      if (x < -28) {
        x = safeW + 24;
      } else if (x > safeW + 28) {
        x = -24;
      }

      const twinkle = 0.72 + 0.28 * Math.sin(phase * 1.15);
      next.push({
        ...p,
        x,
        y,
        phase,
        rotation: p.rotation + p.rotationSpeed * dt,
        alpha: p.baseAlpha * twinkle,
      });
    }
  }

  return next;
}
