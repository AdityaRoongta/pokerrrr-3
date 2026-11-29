'use client';
import { useEffect, useState } from 'react';
import EquityWorker from './equity-worker?worker';

export function useShowdownEquity(room: any, effects: any) {
  const [result, setResult] = useState<any>(null);
  const eligible = room?.phase === 'showdown' && room.runVote?.revealed && !room.uncontested && effects.showdown;
  const run = effects.stage.run || (effects.stage.phase === 'summary' ? room?.runCount || 1 : 1);
  const players = eligible ? room.players.filter((p: any) => p.inHand && !p.folded && p.cards?.length).map((p: any) => ({ id: p.id, cards: p.cards })) : [];
  const expected = eligible ? room.players.filter((p: any) => p.inHand && !p.folded).length : 0;
  const visibleBoard = eligible ? (room.runBoards?.[run - 1] || room.board).filter((_: number, i: number) => effects.boardVisible(i, run - 1)) : [];
  // The flop is one street even though its three cards animate individually.
  const board = visibleBoard.length < 3 ? [] : visibleBoard;
  // A previous run's exposed non-shared cards are public dead cards. Never
  // consume unrevealed cards from the server's precomputed second board.
  const shared = room?.runVote?.sharedBoard?.length || 0;
  const deadCards = eligible && run === 2 ? (room.runBoards?.[0] || []).slice(shared).filter((_: number, i: number) => effects.boardVisible(i + shared, 0)) : [];
  const context = eligible ? `${room.code}:${room.handStartedAt}:${run}` : '';
  const payload = eligible && players.length === expected && expected >= 2 ? { players, board, deadCards, game: room.game, run, context } : null;
  const key = payload ? JSON.stringify(payload) : '';
  useEffect(() => {
    if (!key) return;
    const worker = new EquityWorker();
    worker.onmessage = event => { if (event.data.key === key && !event.data.error) setResult(event.data); };
    worker.postMessage({ ...JSON.parse(key), key });
    return () => worker.terminate();
  }, [key]);
  if (!payload) return null;
  const previous = result?.context === context ? result : null;
  return { ...previous, equities: previous?.equities || {}, run, updating: result?.key !== key };
}
