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
  assert.match(result.skipped[0], /Both runout boards/);
  assert.match(result.skipped[1], /start time/);
});

test('run-it-twice preserves both boards and per-run payouts', () => {
  const hand = makeHand('PLO5');
  hand.runCount = 2;
  hand.boards = [[26,27,28,29,30], [26,27,28,31,32]];
  hand.result = [{ id:'hero', name:'Hero', wonAmount:30, pots:[{label:'Main pot', amount:30, run:1}] },
    { id:'other', name:'Other', wonAmount:30, pots:[{label:'Main pot', amount:30, run:2}] }];
  const {text, skipped} = pokerStarsExport([{code:'ABC234', hands:[hand]}], 'hero');
  assert.deepEqual(skipped, []);
  assert.match(text, /\*\*\* FLOP \*\*\* \[2h 3h 4h\]/);
  assert.match(text, /\*\*\* FIRST TURN \*\*\* \[2h 3h 4h\] \[5h\]/);
  assert.match(text, /\*\*\* SECOND RIVER \*\*\* \[2h 3h 4h 7h\] \[8h\]/);
  assert.match(text, /Hero collected 30 from pot[\s\S]*Other collected 30 from pot/);
  assert.match(text, /Hand was run twice/);
});

test('side-pot payouts remain separate and reconcile', () => {
  const hand = makeHand('NLH');
  hand.result = [{id:'hero', name:'Hero', wonAmount:40, pots:[{label:'Main pot',amount:40,run:1}]},
    {id:'other', name:'Other', wonAmount:20, pots:[{label:'Side pot 1',amount:20,run:1}]}];
  const {text, skipped} = pokerStarsExport([{code:'ABC234', hands:[hand]}], 'hero');
  assert.deepEqual(skipped, []);
  assert.match(text, /Hero collected 40 from main pot/);
  assert.match(text, /Other collected 20 from side pot-1/);
});
