import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { GlobeConfig } from "./Globe";

/**
 * The 3D globe (three.js) loaded only when it's needed, so it never slows the first paint:
 * after the page has finished loading and the browser is idle, and only once the globe is near the screen.
 * Visitors with data saver on get no 3D at all. The space is reserved by `.globe-wrap`, so nothing shifts.
 */
const Globe = lazy(() => import("./Globe").then((m) => ({ default: m.Globe })));

let pageReady: Promise<void> | null = null;
/**
 * The globe starts on the visitor's first move — mouse, scroll, touch or key — after the page has loaded,
 * or after a few seconds regardless. The first screen is therefore fast on every device.
 */
const WAKE = ["pointermove", "pointerdown", "scroll", "wheel", "touchstart", "keydown"] as const;
function whenPageReady() {
  pageReady ??= new Promise<void>((res) => {
    const idle = () => (window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 300)))(() => res(), { timeout: 1500 });
    const afterLoad = (fn: () => void) => (document.readyState === "complete" ? fn() : addEventListener("load", fn, { once: true }));
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      WAKE.forEach((e) => removeEventListener(e, go));
      afterLoad(idle);
    };
    WAKE.forEach((e) => addEventListener(e, go, { once: true, passive: true }));
    setTimeout(go, 9000);
  });
  return pageReady;
}

export function GlobeLazy(props: { config?: GlobeConfig; label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (c?.saveData) return;
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        void whenPageReady().then(() => alive && setShow(true));
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
    };
  }, []);
  if (show) {
    return (
      <Suspense fallback={<div className="globe-3d globe-wait" role="img" aria-label={props.label} />}>
        <Globe {...props} />
      </Suspense>
    );
  }
  return (
    <div ref={ref} className="globe-3d globe-wait" role="img" aria-label={props.label}>
      <div className="globe-fallback" />
    </div>
  );
}
