import test from 'node:test';
import assert from 'node:assert/strict';
import { showdownEquity } from '../lib/showdown-equity.mjs';

const card = value => '23456789TJQKA'.indexOf(value[0]) + 13 * 'cdhs'.indexOf(value[1]);
const cards = text => text.split(' ').map(card);

test('completed board awards equal shares for a board-playing hold’em tie', () => {
  const result = showdownEquity({ game: 'NLH', players: [{ id: 'a', cards: cards('2c 3d') }, { id: 'b', cards: cards('4c 5d') }], board: cards('Ts Js Qs Ks As') });
  assert.equal(result.exact, true);
  assert.deepEqual(result.equities, { a: 50, b: 50 });
});

test('turn equity enumerates every possible unknown river', () => {
  const result = showdownEquity({ game: 'NLH', players: [{ id: 'a', cards: cards('Ac As') }, { id: 'b', cards: cards('Kc Ks') }], board: cards('2c 3d 7h 9s') });
  assert.equal(result.exact, true);
  assert.equal(result.samples, 44);
  assert.ok(result.equities.a > result.equities.b);
  assert.ok(Math.abs(result.equities.a + result.equities.b - 100) < 1e-8);
});

test('PLO5 uses exactly two hole cards and accounts for known dead cards', () => {
  const result = showdownEquity({ game: 'PLO5', players: [{ id: 'a', cards: cards('Ac Kc 2h 3d 4s') }, { id: 'b', cards: cards('Ah Ad 5h 6d 8s') }], board: cards('Qc Jc Tc 9d'), deadCards: cards('7s') });
  assert.equal(result.samples, 37);
  assert.equal(result.exact, true);
  assert.ok(Math.abs(result.equities.a + result.equities.b - 100) < 1e-8);
});

test('incomplete flop and preflop calculations identify estimates', () => {
  const result = showdownEquity({ game: 'NLH', players: [{ id: 'a', cards: cards('Ac As') }, { id: 'b', cards: cards('Kc Ks') }], board: [], samples: 12 });
  assert.equal(result.exact, false);
  assert.equal(result.samples, 12);
});
