'use client';
import { useEffect, useState } from 'react';
import EquityWorker from './equity-worker?worker';
import { requestEquity } from './equity-request.mjs';
import { equityInput } from './equity-input.mjs';

export function useShowdownEquity(room: any, effects: any) {
  const [result, setResult] = useState<any>(null);
  const [failedKey, setFailedKey] = useState('');
  const payload = equityInput(room, effects);
  const key = payload ? JSON.stringify(payload) : '';
  useEffect(() => {
    if (!key) return;
    return requestEquity({ createWorker: () => new EquityWorker(), payload: { ...JSON.parse(key), key }, onResult: (data: any) => setResult(data), onFailure: () => setFailedKey(key) });
  }, [key]);
  if (!payload || failedKey === key) return null;
  const previous = result?.context === payload.context ? result : null;
  return { ...previous, equities: previous?.equities || {}, run: payload.run, updating: result?.key !== key };
}
