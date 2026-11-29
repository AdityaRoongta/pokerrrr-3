// Only revealed contenders and publicly exposed dead cards may be supplied.
export function exactPreflop(engine, { players, board, deadCards = [], game }) {
  const count = { NLH: 2, PLO4: 4, PLO5: 5 }[game];
  if (!count || board.length !== 0 || players.length < 2 || players.some(p => !p.id || p.cards.length !== count) || new Set(players.map(p => p.id)).size !== players.length) throw new Error('Invalid showdown');
  const known = [...players.flatMap(p => p.cards), ...deadCards];
  if (new Set(known).size !== known.length || known.some(c => !Number.isInteger(c) || c < 0 || c > 51) || 52 - known.length < 5) throw new Error('Invalid known cards');
  const card = n => '23456789TJQKA'[n % 13] + 'cdhs'[Math.floor(n / 13)];
  const result = engine._equity({ variant: game === 'PLO4' ? 'PLO' : game, players: players.map(p => p.cards.map(card)), board: [], dead: deadCards.map(card), method: { type: 'exact' } });
  if (!result.exact || !result.runouts || result.players.length !== players.length || result.players.some(p => !Number.isFinite(p.equity))) throw new Error('Invalid equity result');
  return { equities: Object.fromEntries(players.map((p, i) => [p.id, result.players[i].equity * 100])), exact: true, samples: result.runouts };
}
