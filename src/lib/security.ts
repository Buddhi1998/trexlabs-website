/**
 * Production-only frontend hardening.
 * This is a deterrent, not real security — the source is still public.
 * XSS protection comes from React's default escaping; no user HTML is ever injected.
 */
export function initSecurity() {
  if (!import.meta.env.PROD) return;

  const devKeys = new Set(["F12", "F13", "F14", "F15"]);
  const onKey = (e: KeyboardEvent) => {
    const k = e.key;
    if (
      devKeys.has(k) ||
      (e.ctrlKey && e.shiftKey && ["I", "J", "C", "K"].includes(k.toUpperCase())) ||
      (e.metaKey && e.altKey && ["I", "J", "C"].includes(k.toUpperCase())) ||
      (e.ctrlKey && k === "u")
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  };
  const onMenu = (e: MouseEvent) => e.preventDefault();

  addEventListener("keydown", onKey, { capture: true, passive: false });
  addEventListener("contextmenu", onMenu, { capture: true });

  // DevTools opened anyway: don't leave a readable console behind.
  const trap = () => {
    try {
      const zero = () => {};
      const stub = {} as Record<string, unknown>;
      for (const m of ["log", "info", "warn", "error", "debug", "trace", "group", "groupEnd", "table", "dir"]) stub[m] = zero;
      Object.defineProperty(window, "console", { value: stub, configurable: true, writable: true });
    } catch {
      /* ignore */
    }
  };
  const width = () => {
    const el = document.documentElement;
    const gap =
      window.outerWidth > 0 &&
      (Math.abs(window.outerWidth - el.clientWidth) > 160 || Math.abs(window.outerHeight - el.clientHeight) > 160);
    if (gap) trap();
  };
  setInterval(width, 3000);
}
