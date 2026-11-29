// All failure paths are isolated from the table and cancel obsolete work.
export function requestEquity({ createWorker, payload, onResult, onFailure, timeoutMs = 20000 }) {
  let worker, timer, active = true;
  const cleanup = () => {
    if (!active) return;
    active = false;
    clearTimeout(timer);
    try { worker?.terminate(); } catch { /* best effort */ }
  };
  const fail = () => {
    if (!active) return;
    cleanup();
    onFailure();
  };
  try {
    worker = createWorker();
    worker.onmessage = event => {
      if (!active || event.data?.key !== payload.key) return;
      if (event.data.error) return fail();
      cleanup();
      onResult(event.data);
    };
    worker.onerror = fail;
    worker.onmessageerror = fail;
    timer = setTimeout(fail, timeoutMs);
    worker.postMessage(payload);
  } catch { fail(); }
  return cleanup;
}
