// Build inputs exclusively from the live players' revealed cards and boards
// actually visible to the viewer at this presentation instant.
export function equityInput(room, effects) {
  if (!(room?.phase === 'showdown' && room.runVote?.revealed && !room.uncontested && effects.showdown)) return null;
  const run = effects.stage.run || (effects.stage.phase === 'summary' ? room.runCount || 1 : 1);
  const contenders = room.players.filter(p => p.inHand && !p.folded);
  if (contenders.length < 2 || contenders.some(p => !p.cards?.length)) return null;
  const players = contenders.map(p => ({ id: p.id, cards: p.cards }));
  const visibleBoard = (room.runBoards?.[run - 1] || room.board).filter((_, i) => effects.boardVisible(i, run - 1));
  const board = visibleBoard.length < 3 ? [] : visibleBoard;
  const shared = room.runVote.sharedBoard?.length || 0;
  const deadCards = run === 2 ? (room.runBoards?.[0] || []).slice(shared).filter((_, i) => effects.boardVisible(i + shared, 0)) : [];
  return { players, board, deadCards, game: room.game, run, context: `${room.code}:${room.handStartedAt}:${run}` };
}
