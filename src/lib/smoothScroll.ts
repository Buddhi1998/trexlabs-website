import type Lenis from "lenis";

/**
 * Smooth, eased page scrolling (Lenis) for mouse and trackpad users.
 * Phones and tablets keep their own native scrolling, and it is off for visitors who prefer reduced motion.
 * Inner scroll areas (chat, menus, cookie banner) opt out with data-lenis-prevent.
 * The library is downloaded only on devices that use it, so phones never load it.
 */
let lenis: Lenis | null = null;
let starting = false;

export function startSmoothScroll() {
  if (lenis || starting || typeof window === "undefined") return;
  if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  starting = true;
  void import("lenis").then(({ default: LenisClass }) => run(new LenisClass({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), wheelMultiplier: 1, smoothWheel: true, anchors: { offset: -80 } })));
}

function run(l: Lenis) {
  lenis = l;
  const raf = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

/** Scrolls to an element or position, smoothly when Lenis runs, natively otherwise. */
export function scrollToTarget(target: HTMLElement | number, opts: { immediate?: boolean; offset?: number } = {}) {
  if (lenis) {
    // Keep clear of the fixed header: use the element's scroll-margin-top (or 80px).
    const off = opts.offset ?? (typeof target === "number" ? 0 : -(parseFloat(getComputedStyle(target).scrollMarginTop) || 80));
    lenis.scrollTo(target, { immediate: opts.immediate, offset: off, duration: 1.2 });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: opts.immediate ? ("instant" as ScrollBehavior) : "smooth" });
  else target.scrollIntoView({ behavior: opts.immediate ? ("instant" as ScrollBehavior) : "smooth", block: "start" });
}

/** Pause / resume smooth scrolling (e.g. while a full-screen menu is open). */
export const pauseSmoothScroll = (on: boolean) => (on ? lenis?.stop() : lenis?.start());
