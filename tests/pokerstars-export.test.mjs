import test from 'node:test';
import assert from 'node:assert/strict';
import { pokerStarsExport } from '../lib/pokerstars-export.mjs';

const makeHand = game => {
  const count = { NLH: 2, PLO4: 4, PLO5: 5 }[game];
  return { number: 1, game, board: [26, 27, 28], pot: 60, runCount: 1,
    showdown: [{ name: 'Other', cards: Array.from({length: count}, (_, i) => i + 13) }],
    result: [{ id: 'hero', name: 'Hero', wonAmount: 60, pots: [{ label: 'Main pot' }] }],
    audit: { startedAt: Date.UTC(2026, 10, 27, 12, 30), dealerSeat: 0,
      players: [{ playerId: 'hero', name: 'Hero', seat: 0, startingStack: 1000, holeCards: Array.from({length: count}, (_, i) => i) },
        { playerId: 'other', name: 'Other', seat: 1, startingStack: 1000, holeCards: Array.from({length: count}, (_, i) => i + 13) }],
      blinds: [{ type: 'small_blind', playerId: 'hero', amount: 5 }, { type: 'big_blind', playerId: 'other', amount: 10 }],
      actions: [{ playerId: 'hero', type: 'call', street: 'preflop', chipsAdded: 5, streetTotal: 10 },
        { playerId: 'other', type: 'check', street: 'preflop', chipsAdded: 0, streetTotal: 10 },
        { playerId: 'hero', type: 'bet', street: 'flop', chipsAdded: 20, streetTotal: 20 },
        { playerId: 'other', type: 'call', street: 'flop', chipsAdded: 20, streetTotal: 20 }] } };
};

for (const game of ['NLH', 'PLO4', 'PLO5']) test(`${game} exports public cards and the viewer's own cards`, () => {
  const hand = makeHand(game), converted = pokerStarsExport([{code: 'ABC234', hands: [hand]}], 'hero');
  assert.deepEqual(converted.skipped, []);
  assert.match(converted.text, /Dealt to Hero \[2c 3c/);
  assert.match(converted.text, /Other: shows \[2d 3d/);
  assert.match(converted.text, /\*\*\* FLOP \*\*\* \[2h 3h 4h\]/);
  assert.match(converted.text, /Total pot 60 \| Rake 0/);
  hand.showdown = [];
  assert.doesNotMatch(pokerStarsExport([{code: 'ABC234', hands: [hand]}], 'hero').text, /2d 3d/);
});

test('unsupported hands and missing data are reported rather than invented', () => {
  const hand = makeHand('NLH');
  const result = pokerStarsExport([{code: 'ABC234', hands: [{...hand, runCount: 2}, {...hand, number: 2, audit: {...hand.audit, startedAt: undefined}}]}], 'hero');
  assert.equal(result.text, '');
  assert.match(result.skipped[0], /Run-it-twice/);
  assert.match(result.skipped[1], /start time/);
});
