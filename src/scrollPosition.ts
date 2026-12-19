// Manual scrolling doesn't update the section in the URL. Only use the saved
// offset on reload of the same history entry, never for a newly opened link.
const storageKey = 'portfolio:reload-position';

export function rememberScrollPosition() {
  try {
    const key = window.history.state?.key ?? 'default';
    sessionStorage.setItem(storageKey, JSON.stringify({ key, y: window.scrollY }));
  } catch { /* Storage can be disabled. */ }
}

export function getReloadPosition(key: string): number | null {
  const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  if (navigation?.type !== 'reload') return null;
  try {
    const position = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null');
    return position?.key === key && Number.isFinite(position.y) ? position.y : null;
  } catch {
    return null;
  }
}

export function restoreAfterLayout(top: number) {
  // Browser scroll anchoring may adjust the offset while fonts load. Stop
  // correcting immediately if the visitor interacts with the new page.
  const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  let cancelled = false;
  function cancel() {
    cancelled = true;
    inputs.forEach(type => window.removeEventListener(type, cancel));
  }
  inputs.forEach(type => window.addEventListener(type, cancel, { passive: true }));
  window.scrollTo({ top, behavior: 'instant' });
  document.fonts.ready.then(() => {
    if (!cancelled) window.scrollTo({ top, behavior: 'instant' });
    cancel();
  });
  return cancel;
}
