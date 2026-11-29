import { showdownEquity } from '../showdown-equity.mjs';
import { exactPreflop } from './exact-preflop.mjs';
import { loadEngine } from './vendor/pi-poker-eval/engine.mjs';

self.onmessage = async (event: MessageEvent) => {
  try {
    const { key, context } = event.data;
    const result = event.data.board.length === 0
      ? exactPreflop(await loadEngine(new URL('./vendor/pi-poker-eval/engine.wasm', import.meta.url)), event.data)
      : showdownEquity(event.data);
    self.postMessage({ key, context, ...result });
  }
  catch { self.postMessage({ key: event.data.key, error: true }); }
};
