/**
 * Intro gate: the page loader announces when the page is being revealed, and the
 * hero intro waits for it, so the two read as one motion. If there's no loader
 * (repeat visit in the same session), the gate opens straight away.
 */
let revealed = false;
const listeners = new Set<() => void>();

/** Run `cb` once the page is revealed (immediately if it already is). Returns an unsubscribe. */
export function onReveal(cb: () => void): () => void {
  if (revealed) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** Called by the loader (or on a skipped load) to open the gate. */
export function markRevealed() {
  if (revealed) return;
  revealed = true;
  listeners.forEach((cb) => cb());
  listeners.clear();
}

/** sessionStorage key: the loader plays once per browser session. */
export const LOADER_SEEN_KEY = "synrgy:loader-seen";
