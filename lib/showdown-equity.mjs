import { evaluate } from './poker.mjs';

// Equal-share showdown equity, not expected chip payout in side pots. Hidden
// folded cards and future boards must never be passed as known cards.
export function showdownEquity({ players, board, deadCards = [], game, samples = 1200, random = Math.random }) {
  if (players.length < 2 || board.length > 5) throw new Error('Invalid showdown');
  const known = [...players.flatMap(p => p.cards), ...board, ...deadCards];
  if (new Set(known).size !== known.length || known.some(c => !Number.isInteger(c) || c < 0 || c > 51)) throw new Error('Invalid known cards');
  const deck = Array.from({ length: 52 }, (_, i) => i).filter(c => !known.includes(c));
  const missing = 5 - board.length;
  if (missing > deck.length) throw new Error('Insufficient unknown cards');
  const shares = players.map(() => 0);
  let count = 0;
  const score = cards => {
    const runout = [...board, ...cards];
    const scores = players.map(p => evaluate(p.cards, runout, game));
    const high = Math.max(...scores);
    const winners = scores.filter(s => s === high).length;
    scores.forEach((s, i) => { if (s === high) shares[i] += 1 / winners; });
    count++;
  };
  // Enumerate every possible river (and the completed board) exactly.
  if (missing === 0) score([]);
  else if (missing === 1) deck.forEach(c => score([c]));
  else {
    for (let n = 0; n < samples; n++) {
      const pool = [...deck];
      for (let i = 0; i < missing; i++) {
        const j = i + Math.floor(random() * (pool.length - i));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      score(pool.slice(0, missing));
    }
  }
  return { equities: Object.fromEntries(players.map((p, i) => [p.id, shares[i] / count * 100])), exact: missing <= 1, samples: count };
}
