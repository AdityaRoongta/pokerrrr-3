import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadEngine } from '../lib/client/vendor/pi-poker-eval/engine.mjs';
import { exactPreflop } from '../lib/client/exact-preflop.mjs';

const bytes = readFileSync(new URL('../lib/client/vendor/pi-poker-eval/engine.wasm', import.meta.url));
const engine = await loadEngine(`data:application/wasm;base64,${bytes.toString('base64')}`);

test('exact preflop AA against KK counts every legal board', () => {
  const result = exactPreflop(engine, { game: 'NLH', board: [], players: [{ id: 'a', cards: [12, 25] }, { id: 'b', cards: [11, 24] }] });
  assert.equal(result.samples, 1712304);
  assert.equal(result.exact, true);
  assert.ok(Math.abs(result.equities.a - 82.63661126) < 0.00001);
  assert.ok(Math.abs(result.equities.a + result.equities.b - 100) < 0.00001);
});

test('exact preflop accounts for dead cards and rejects duplicates', () => {
  const payload = { game: 'PLO5', board: [], players: [{ id: 'a', cards: [0, 1, 2, 3, 4] }, { id: 'b', cards: [13, 14, 15, 16, 17] }] };
  const result = exactPreflop(engine, { ...payload, deadCards: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51] });
  assert.equal(result.samples, 3003);
  assert.ok(Math.abs(result.equities.a + result.equities.b - 100) < 0.00001);
  assert.throws(() => exactPreflop(engine, { ...payload, deadCards: [0] }));
});
