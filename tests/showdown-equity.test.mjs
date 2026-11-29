import test from 'node:test';
import assert from 'node:assert/strict';
import { showdownEquity } from '../lib/showdown-equity.mjs';
import { equityInput } from '../lib/client/equity-input.mjs';
import { requestEquity } from '../lib/client/equity-request.mjs';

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
  assert.ok(Math.abs(result.equities.a - 100 * 42 / 44) < 1e-8);
  assert.ok(Math.abs(result.equities.b - 100 * 2 / 44) < 1e-8);
  assert.ok(Math.abs(result.equities.a + result.equities.b - 100) < 1e-8);
});

test('PLO5 uses exactly two hole cards and accounts for known dead cards', () => {
  const result = showdownEquity({ game: 'PLO5', players: [{ id: 'a', cards: cards('Ac Kc 2h 3d 4s') }, { id: 'b', cards: cards('Ah Ad 5h 6d 8s') }], board: cards('Qc Jc Tc 9d'), deadCards: cards('7s') });
  assert.equal(result.samples, 37);
  assert.equal(result.exact, true);
  assert.ok(Math.abs(result.equities.a + result.equities.b - 100) < 1e-8);
});

test('preflop calculations identify estimates', () => {
  const result = showdownEquity({ game: 'NLH', players: [{ id: 'a', cards: cards('Ac As') }, { id: 'b', cards: cards('Kc Ks') }], board: [], samples: 12 });
  assert.equal(result.exact, false);
  assert.equal(result.samples, 12);
});

for (const [game, first, second, count] of [
  ['NLH', 'Ac As', 'Kc Ks', 990],
  ['PLO4', 'Ac As 2c 3c', 'Kc Ks 4c 5c', 820],
  ['PLO5', 'Ac As 2c 3c 6c', 'Kc Ks 4c 5c 7c', 741]
]) test(`${game} flop enumerates all possible turn-river combinations`, () => {
  const result = showdownEquity({ game, players: [{ id: 'a', cards: cards(first) }, { id: 'b', cards: cards(second) }], board: cards('2d 3d 4d') });
  assert.equal(result.exact, true);
  assert.equal(result.samples, count);
  assert.ok(Math.abs(result.equities.a + result.equities.b - 100) < 1e-7);
});

test('known river outcome, multiway ties, and Omaha two-hole-card requirement', () => {
  const players = [{ id: 'a', cards: cards('Ac Ad') }, { id: 'b', cards: cards('Kc Kd') }, { id: 'c', cards: cards('Qc Qd') }];
  assert.deepEqual(showdownEquity({ players, game: 'NLH', board: cards('2c 3d 7h 9s Jc') }).equities, { a: 100, b: 0, c: 0 });
  const tie = showdownEquity({ players, game: 'NLH', board: cards('Ts Js Qs Ks As') }).equities;
  assert.ok(Object.values(tie).every(value => Math.abs(value - 100 / 3) < 1e-9));
  for (const [game, extra] of [['PLO4', '2c 3d'], ['PLO5', '2c 3d 4h']]) {
    const result = showdownEquity({ game, players: [{ id: 'a', cards: cards(`As Kd ${extra}`) }, { id: 'b', cards: cards(`4s 5s ${game === 'PLO4' ? '6c 7d' : '6c 7d 8h'}`) }], board: cards('Ts Js Qs Ks 9c') });
    assert.equal(result.equities.a, 0);
    assert.equal(result.equities.b, 100);
  }
});

test('rejects duplicate and invalid input cards', () => {
  assert.throws(() => showdownEquity({ game: 'NLH', players: [{ id: 'a', cards: cards('Ac As') }, { id: 'b', cards: cards('Kc Ks') }], board: cards('Ac 3d 7h') }), /Invalid known cards/);
  assert.throws(() => showdownEquity({ game: 'NLH', players: [{ id: 'a', cards: [52, 1] }, { id: 'b', cards: [2, 3] }], board: [] }), /Invalid known cards/);
});

test('runout input uses visible shared cards and public previous-run dead cards only', () => {
  const room = { code: 'X', handStartedAt: 1, phase: 'showdown', game: 'NLH', runCount: 2, runVote: { revealed: true, sharedBoard: [4, 5, 6] }, runBoards: [[4, 5, 6, 7, 8], [4, 5, 6, 9, 10]], players: [{ id: 'a', inHand: true, cards: [0, 1] }, { id: 'b', inHand: true, cards: [2, 3] }, { id: 'f', inHand: true, folded: true, cards: [11, 12] }] };
  const effects = { showdown: true, stage: { run: 2, phase: 'dealing' }, boardVisible: (i, run) => run === 0 || i < 4 };
  const input = equityInput(room, effects);
  assert.deepEqual(input.board, [4, 5, 6, 9]);
  assert.deepEqual(input.deadCards, [7, 8]);
  assert.deepEqual(input.players.map(p => p.id), ['a', 'b']);
  assert.equal(JSON.stringify(input).includes('10'), false);
  effects.boardVisible = (i, run) => run === 0 || i < 2;
  assert.deepEqual(equityInput(room, effects).board, []);
  room.players[1].cards = undefined;
  assert.equal(equityInput(room, effects), null);
});

test('worker failures, cancellation, stale messages and timeouts cannot overwrite a result', async () => {
  let failures = 0, results = 0, worker;
  const args = { payload: { key: 'current' }, onFailure: () => failures++, onResult: () => results++ };
  requestEquity({ ...args, createWorker: () => { throw Error('unavailable'); } });
  assert.equal(failures, 1);
  const createWorker = () => (worker = { postMessage() {}, terminate() {} });
  const cancel = requestEquity({ ...args, createWorker });
  worker.onmessage({ data: { key: 'old' } });
  assert.equal(results, 0);
  cancel();
  worker.onmessage({ data: { key: 'current' } });
  assert.equal(results, 0);
  requestEquity({ ...args, createWorker });
  worker.onerror();
  assert.equal(failures, 2);
  requestEquity({ ...args, createWorker });
  worker.onmessageerror();
  assert.equal(failures, 3);
  requestEquity({ ...args, createWorker });
  worker.onmessage({ data: { key: 'current', error: true } });
  assert.equal(failures, 4);
  requestEquity({ ...args, createWorker, timeoutMs: 5 });
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(failures, 5);
});

for (const shared of [0, 3, 4]) test(`second-run equity excludes first-run public cards with ${shared} shared cards`, () => {
  const first = [10, 11, 12, 13, 14], second = [...first.slice(0, shared), ...[15, 16, 17, 18, 19].slice(shared)];
  const room = { code: 'X', handStartedAt: 1, phase: 'showdown', game: 'NLH', runCount: 2, runVote: { revealed: true, sharedBoard: first.slice(0, shared) }, runBoards: [first, second], players: [{ id: 'a', inHand: true, cards: [0, 1] }, { id: 'b', inHand: true, cards: [2, 3] }] };
  const effects = { showdown: true, stage: { run: 2, phase: 'dealing' }, boardVisible: (i, run) => run === 0 || i < shared };
  const input = equityInput(room, effects);
  assert.deepEqual(input.deadCards, first.slice(shared));
  assert.deepEqual(input.board, first.slice(0, shared));
  assert.ok(second.slice(shared).every(card => !input.board.includes(card) && !input.deadCards.includes(card)));
});
