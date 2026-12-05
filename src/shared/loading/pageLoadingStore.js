/**
 * Page loading for the whole app.
 *
 * A "session" starts when a page begins to load (or when the app starts).
 * While the session is open, every loader on the page joins it, so the logo
 * stays in the middle of the screen until all of the page data is ready.
 * The loader host closes the session when the logo starts to fly back to
 * the header. Loaders that start after that (for example a list that
 * reloads after a filter change) do not cover the page again.
 */
let sequence = 0;
const holds = new Set();
const listeners = new Set();

// The app starts with one open session and one hold for the first render.
const BOOT_HOLD = "boot";
holds.add(BOOT_HOLD);
let sessionOpen = true;
let snapshot = { count: holds.size, sessionOpen };

function publish() {
  snapshot = { count: holds.size, sessionOpen };
  listeners.forEach((listener) => listener());
}

/** A page starts to load: open a session (if needed) and hold it. */
export function holdPageLoading() {
  const id = ++sequence;
  holds.add(id);
  sessionOpen = true;
  publish();
  return id;
}

/** A part of a page starts to load: hold only if a session is open. */
export function joinPageLoading() {
  if (!sessionOpen) return null;
  const id = ++sequence;
  holds.add(id);
  publish();
  return id;
}

export function releasePageLoading(id) {
  if (id == null || !holds.delete(id)) return;
  publish();
}

/** The first render of the app is done. */
export function releaseBootHold() {
  releasePageLoading(BOOT_HOLD);
}

/** The host calls this when the logo starts to fly back to the header. */
export function closePageSession() {
  if (!sessionOpen) return;
  sessionOpen = false;
  publish();
}

export const getPageLoadingSnapshot = () => snapshot;

export function subscribePageLoading(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
