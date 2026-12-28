// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

/**
 * Resolves after `ms`, or as soon as `signal` aborts, whichever comes first.
 * It never rejects: callers that pass a signal check `signal.aborted` afterwards.
 */
export const sleep = (ms: number, signal?: AbortSignal | null | undefined) =>
  new Promise<void>((resolve) => {
    if (signal?.aborted) return resolve();

    const done = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', done);
      resolve();
    };
    const timer = setTimeout(done, ms);
    signal?.addEventListener('abort', done, { once: true });
  });
