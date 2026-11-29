import { evaluate } from './poker.mjs';

// Equal-share showdown equity, not expected chip payout in side pots. Hidden
// folded cards and future boards must never be passed as known cards.
export function showdownEquity({ players, board, deadCards = [], game, samples = 1200, random = Math.random }) {
  const holeCount = { NLH: 2, PLO4: 4, PLO5: 5 }[game];
  if (!holeCount || players.length < 2 || ![0, 3, 4, 5].includes(board.length) || players.some(p => !p.id || p.cards.length !== holeCount) || new Set(players.map(p => p.id)).size !== players.length || !Number.isSafeInteger(samples) || samples < 1) throw new Error('Invalid showdown');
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
  // Enumerate every unordered turn/river pair after the flop, and every river.
  if (missing === 0) score([]);
  else if (missing === 1) deck.forEach(c => score([c]));
  else if (missing === 2) {
    for (let i = 0; i < deck.length; i++) for (let j = i + 1; j < deck.length; j++) score([deck[i], deck[j]]);
  }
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
  return { equities: Object.fromEntries(players.map((p, i) => [p.id, shares[i] / count * 100])), exact: missing <= 2, samples: count };
}
