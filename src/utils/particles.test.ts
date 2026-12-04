import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createAmbientParticles,
  createHeartBurstParticles,
  stepParticles,
} from './particles';

function deterministicRng(seed = 42): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

test('createAmbientParticles spawns mix of glowing hearts and soft motes within viewport', () => {
  const rng = deterministicRng(7);
  const list = createAmbientParticles(1440, 900, 40, rng);
  assert.equal(list.length, 40);

  const hearts = list.filter((p) => p.kind === 'ambient-heart');
  const motes = list.filter((p) => p.kind === 'mote');
  assert.equal(hearts.length, 10);
  assert.equal(motes.length, 30);

  for (const p of list) {
    assert.ok(p.x >= 0 && p.x <= 1440);
    assert.ok(p.y >= 0 && p.y <= 900);
    assert.ok(p.vy < 0, 'ambient particles should gently drift upward');
  }
});

test('createHeartBurstParticles spawns luminous hearts and sparks centered on click origin', () => {
  const rng = deterministicRng(13);
  const burst = createHeartBurstParticles(720, 450, 30, 500, rng);
  assert.equal(burst.length, 30);

  const hearts = burst.filter((p) => p.kind === 'burst-heart');
  assert.ok(hearts.length >= 18);

  for (const p of burst) {
    assert.ok(Math.abs(p.x - 720) <= 15);
    assert.ok(Math.abs(p.y - 450) <= 10);
    assert.ok(Number.isFinite(p.maxLife) && p.maxLife > 0.5);
  }
});

test('stepParticles wraps ambient particles and expires burst particles smoothly', () => {
  const rng = deterministicRng(99);
  const ambient = createAmbientParticles(1200, 800, 4, rng);
  // Push one ambient particle past top edge to verify wrap-around
  ambient[0] = { ...ambient[0], y: -30, vy: -20 };
  const steppedAmbient = stepParticles(ambient, 0.03, 1200, 800);
  assert.equal(steppedAmbient.length, 4);
  assert.ok(steppedAmbient[0].y > 800, 'ambient particle wraps back to bottom');

  let burst = createHeartBurstParticles(600, 400, 12, 100, rng);
  // Simulate 4 seconds in 0.04s increments
  for (let i = 0; i < 100; i += 1) {
    burst = stepParticles(burst, 0.04, 1200, 800);
  }
  assert.equal(burst.length, 0, 'all finite burst particles expire cleanly');
});
