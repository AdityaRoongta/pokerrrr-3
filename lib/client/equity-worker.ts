import { showdownEquity } from '../showdown-equity.mjs';

self.onmessage = (event: MessageEvent) => {
  try {
    const { key, context } = event.data;
    self.postMessage({ key, context, ...showdownEquity(event.data) });
  }
  catch { self.postMessage({ key: event.data.key, error: true }); }
};
