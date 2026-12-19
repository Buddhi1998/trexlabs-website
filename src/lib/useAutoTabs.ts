import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { prefersReducedMotion } from "./motion";

/**
 * Accessible tabs that move on by themselves every `ms` while on screen, like a slideshow.
 * They stop for good once the visitor picks a tab, and pause while the pointer is over them.
 * Arrow keys, Home and End move between tabs.
 */
export function useAutoTabs(count: number, ms: number) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(prefersReducedMotion);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const show = useCallback(
    (i: number, focus = false) => {
      const next = (i + count) % count;
      setCur(next);
      if (focus) tabs.current[next]?.focus({ preventScroll: true });
    },
    [count],
  );

  // Keep the selected tab in view when the tab strip scrolls sideways (phones).
  useEffect(() => {
    const s = strip.current, t = tabs.current[cur];
    if (s && t && s.scrollWidth > s.clientWidth + 4)
      s.scrollTo({ left: t.offsetLeft - s.offsetLeft - 16, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [cur]);

  // Only advance while the tabs are on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => setSeen(e.isIntersecting)), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || hold || !seen) return;
    const t = window.setTimeout(() => setCur((c) => (c + 1) % count), ms);
    return () => window.clearTimeout(t);
  }, [cur, paused, hold, seen, count, ms]);

  const pick = (i: number, focus = false) => {
    setPaused(true);
    show(i, focus);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
    if (step) pick(cur + step, true);
    else if (e.key === "Home") pick(0, true);
    else if (e.key === "End") pick(count - 1, true);
    else return;
    e.preventDefault();
  };

  return {
    cur,
    strip,
    root: {
      ref: rootRef,
      className: "plat" + (paused ? " paused" : "") + (hold ? " hold" : ""),
      style: { "--dur": `${ms / 1000}s` } as CSSProperties,
      onPointerEnter: () => matchMedia("(hover: hover)").matches && setHold(true),
      onPointerLeave: () => setHold(false),
    },
    tab: (i: number) => ({
      ref: (el: HTMLButtonElement | null) => {
        tabs.current[i] = el;
      },
      className: "pt",
      role: "tab" as const,
      id: `pt${i}`,
      "aria-controls": `pp${i}`,
      "aria-selected": i === cur,
      tabIndex: i === cur ? 0 : -1,
      onClick: () => pick(i),
      onKeyDown,
    }),
    panel: (i: number) => ({
      className: "pp" + (i === cur ? " on" : ""),
      role: "tabpanel" as const,
      id: `pp${i}`,
      "aria-labelledby": `pt${i}`,
      "aria-hidden": i !== cur,
    }),
  };
}
