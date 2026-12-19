import { useEffect } from "react";
import { FLY_EVENT, type FlyDetail } from "./events";
import { clamp, prefersReducedMotion } from "./motion";

/**
 * Wires up the site's scroll and pointer motion for everything inside `root`.
 * Pages describe motion with data attributes, so the markup stays readable:
 *
 *  data-r[="scale|left|right"] data-d=".2"  fade/rise in when scrolled into view (delay in s)
 *  <Split> / [data-split]                    word-by-word headline reveal
 *  <Scrub>                                   words light up while scrolling
 *  data-count="350" data-suf="+"             count up when visible
 *  data-tilt="6"                             3D tilt toward the pointer
 *  .spot                                     soft spotlight that follows the pointer
 *  .scale-box[data-w][data-h]                fixed-size UI scaled to its column
 *  .device                                   product screen that un-tilts as it scrolls in
 *  .tl                                       timeline bar that fills on scroll
 *  data-par=".1"                             parallax
 *  data-story + .steps>div[data-lat..]       sticky story: active step, panel and globe flight
 *  data-fly data-lat data-lon data-key       button that flies the nearest globe
 *  data-tz="Europe/London"                   live local clock
 *  data-drag                                 drag-to-scroll rail (mouse)
 *  data-autoscroll                           rail that steps to the next card on its own (pauses on hover/touch)
 *  data-scroll-btn="1" data-target="#rail"   rail arrows
 *  data-journey                             guest-journey line: sets --p (0 to 1) as it scrolls past
 *
 * Re-run it whenever the page changes (the layout passes the route as `key`).
 */
export function useSiteMotion(root: React.RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const RM = prefersReducedMotion();
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = el) => [...r.querySelectorAll<T & Element>(s)] as unknown as T[];
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(t: EventTarget, ev: K | string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, opts);
      cleanups.push(() => t.removeEventListener(ev, fn, opts));
    };

    /* reveal */
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            // data-in, not a class: React rewrites className on re-render (tab hold/pause
            // states, filter buttons) and would wipe an imperatively added `in` class,
            // leaving the element stuck at opacity 0 forever.
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    let pending = $$<HTMLElement>("[data-r],[data-split]");
    pending.forEach((n) => {
      if (n.dataset.d) n.style.setProperty("--d", n.dataset.d + "s");
      io.observe(n);
    });
    cleanups.push(() => io.disconnect());

    // The observer can miss elements on fast flicks, hash jumps and smooth-scroll
    // anchors (the page moves more than a viewport per frame), so anything that has
    // reached the viewport edge is also swept here on every scroll tick — nothing
    // stays invisible once it is on screen.
    const sweepReveals = (vh: number) => {
      if (!pending.length) return;
      pending = pending.filter((n) => {
        if (n.getBoundingClientRect().top >= vh) return true;
        n.setAttribute("data-in", "");
        io.unobserve(n);
        return false;
      });
    };

    /* count up */
    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          cio.unobserve(e.target);
          const n = e.target as HTMLElement;
          const to = +(n.dataset.count ?? 0), suf = n.dataset.suf ?? "", t0 = performance.now(), D = RM ? 0 : 1800;
          const step = (t: number) => {
            const k = D ? clamp((t - t0) / D, 0, 1) : 1;
            n.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))) + suf;
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }),
      { threshold: 0.4 },
    );
    $$("[data-count]").forEach((n) => cio.observe(n));
    cleanups.push(() => cio.disconnect());

    /* tilt + spotlight */
    if (!RM && matchMedia("(hover:hover)").matches) {
      $$<HTMLElement>("[data-tilt]").forEach((n) => {
        const m = +(n.dataset.tilt || 6);
        n.classList.add("tilt");
        on(n, "pointermove", (e: PointerEvent) => {
          const r = n.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          n.style.transform = `perspective(1000px) rotateY(${x * m}deg) rotateX(${-y * m}deg) translateZ(0)`;
        });
        on(n, "pointerleave", () => (n.style.transform = ""));
      });
    }
    $$<HTMLElement>(".spot").forEach((n) =>
      on(n, "pointermove", (e: PointerEvent) => {
        const r = n.getBoundingClientRect();
        n.style.setProperty("--mx", e.clientX - r.left + "px");
        n.style.setProperty("--my", e.clientY - r.top + "px");
      }),
    );

    /* scale boxes: fixed-size UI scaled to the container width */
    const fit = () =>
      $$<HTMLElement>(".scale-box").forEach((b) => {
        const i = b.firstElementChild as HTMLElement | null;
        if (!i) return;
        const w = +(b.dataset.w ?? 1), h = +(b.dataset.h ?? 1), s = b.clientWidth / w;
        i.style.width = w + "px";
        i.style.transform = `scale(${s})`;
        b.style.height = h * s + "px";
      });
    const ro = new ResizeObserver(fit);
    ro.observe(document.documentElement);
    fit();
    cleanups.push(() => ro.disconnect());

    /* scroll-driven */
    const devs = $$<HTMLElement>(".device"), scrubs = $$<HTMLElement>(".scrub"), tls = $$<HTMLElement>(".tl"), pars = $$<HTMLElement>("[data-par]");
    const tick = () => {
      const vh = innerHeight;
      sweepReveals(vh);
      devs.forEach((d) => {
        const r = d.getBoundingClientRect();
        d.style.setProperty("--p", (RM ? 1 : clamp((vh - r.top) / (vh * 0.75), 0, 1)).toFixed(3));
      });
      scrubs.forEach((s) => {
        const r = s.getBoundingClientRect();
        const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
        const ws = s.children, n = Math.round(p * ws.length);
        for (let i = 0; i < ws.length; i++) ws[i].classList.toggle("on", RM || i < n);
      });
      tls.forEach((t) => {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--p", clamp((vh * 0.6 - r.top) / r.height, 0, 1).toFixed(3));
      });
      if (!RM)
        pars.forEach((n) => {
          const r = n.getBoundingClientRect();
          n.style.transform = `translateY(${(r.top + r.height / 2 - vh / 2) * +(n.dataset.par ?? 0)}px)`;
        });
    };
    let raf = 0;
    on(window, "scroll", () => {
      if (!raf) raf = requestAnimationFrame(() => ((raf = 0), tick()));
    }, { passive: true });
    on(window, "resize", tick);
    tick();
    cleanups.push(() => cancelAnimationFrame(raf));

    /* image walls: only animate while on screen (keeps scrolling smooth) */
    const walls = $$(".wall");
    if (walls.length) {
      const wio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("off", !e.isIntersecting)), { rootMargin: "300px 0px" });
      walls.forEach((w) => wio.observe(w));
      cleanups.push(() => wio.disconnect());
    }

    /* globe flights */
    const fly = (from: Element, d: FlyDetail) => from.dispatchEvent(new CustomEvent<FlyDetail>(FLY_EVENT, { detail: d, bubbles: true }));

    /* sticky stories */
    $$<HTMLElement>("[data-story]").forEach((st) => {
      const steps = $$<HTMLElement>(".steps>div", st), pans = $$<HTMLElement>(".pn", st);
      const set = (i: number) => {
        steps.forEach((s, k) => s.classList.toggle("on", k === i));
        pans.forEach((p, k) => p.classList.toggle("on", k === i));
        const s = steps[i];
        if (s?.dataset.lat) fly(s, { lat: +s.dataset.lat, lon: +(s.dataset.lon ?? 0), key: s.dataset.key || undefined });
      };
      const sio = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && set(steps.indexOf(e.target as HTMLElement))), {
        rootMargin: "-45% 0px -45% 0px",
      });
      steps.forEach((s) => sio.observe(s));
      set(0);
      cleanups.push(() => sio.disconnect());
    });

    /* market buttons fly the globe */
    const flyBtns = $$<HTMLElement>("[data-fly]");
    flyBtns.forEach((b) =>
      on(b, "click", () => {
        fly(b, { lat: +(b.dataset.lat ?? 0), lon: +(b.dataset.lon ?? 0), key: b.dataset.key });
        flyBtns.forEach((x) => x.classList.toggle("on", x === b));
      }),
    );

    /* clocks */
    const clk = () =>
      $$<HTMLElement>("[data-tz]").forEach((n) => {
        try {
          n.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: n.dataset.tz }).format(new Date());
        } catch {
          /* unknown zone: keep the printed time */
        }
      });
    // "GMT+5:30" style labels next to clocks; they follow daylight saving in the UK, Australia and New Zealand.
    $$<HTMLElement>("[data-tzoff]").forEach((n) => {
      try {
        const p = new Intl.DateTimeFormat("en-GB", { timeZone: n.dataset.tzoff, timeZoneName: "shortOffset" }).formatToParts(new Date());
        const off = p.find((x) => x.type === "timeZoneName")?.value;
        if (off) n.textContent = off === "GMT" ? "GMT+0" : off;
      } catch {
        /* keep the printed label */
      }
    });
    clk();
    const ci = setInterval(clk, 20000);
    cleanups.push(() => clearInterval(ci));

    /* drag-to-scroll rails */
    $$<HTMLElement>("[data-drag]").forEach((r) => {
      let down = false, x0 = 0, s0 = 0, moved = 0;
      on(r, "pointerdown", (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        down = true;
        moved = 0;
        x0 = e.clientX;
        s0 = r.scrollLeft;
        r.style.scrollSnapType = "none";
      });
      on(window, "pointermove", (e: PointerEvent) => {
        if (!down) return;
        moved = Math.abs(e.clientX - x0);
        r.scrollLeft = s0 - (e.clientX - x0);
      });
      on(window, "pointerup", () => {
        if (down) {
          down = false;
          r.style.scrollSnapType = "";
        }
      });
      on(r, "click", (e: MouseEvent) => {
        if (moved > 6) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, { capture: true });
    });
    $$<HTMLElement>("[data-scroll-btn]").forEach((b) =>
      on(b, "click", () => {
        const t = b.dataset.target ? el.querySelector<HTMLElement>(b.dataset.target) : null;
        t?.scrollBy({ left: +(b.dataset.scrollBtn ?? 1) * t.clientWidth * 0.8, behavior: "smooth" });
      }),
    );
    /* auto-advance rails: a rail steps to the next card by itself while it is on screen,
       pausing while the visitor hovers over it or has just scrolled, dragged or tapped it */
    $$<HTMLElement>("[data-autoscroll]").forEach((r) => {
      if (RM) return;
      let visible = false, touched = 0, hover = false, self = 0;
      const vio = new IntersectionObserver((es) => es.forEach((e) => (visible = e.isIntersecting)), { threshold: 0.3 });
      vio.observe(r);
      cleanups.push(() => vio.disconnect());
      on(r, "scroll", () => { if (performance.now() - self > 900) touched = performance.now(); }, { passive: true });
      on(r, "pointerdown", () => (touched = performance.now()), { capture: true });
      on(r, "pointerenter", (e: PointerEvent) => { if (e.pointerType === "mouse") hover = true; });
      on(r, "pointerleave", () => (hover = false));
      on(r, "focusin", () => (hover = true));
      on(r, "focusout", () => (hover = false));
      const iv = setInterval(() => {
        if (!visible || hover || document.hidden || performance.now() - touched < 4000) return;
        const cs = $$<HTMLElement>(":scope > *", r);
        if (cs.length < 2) return;
        const pad = parseFloat(getComputedStyle(r).scrollPaddingLeft) || 0;
        const max = r.scrollWidth - r.clientWidth;
        // next card after the one sitting at the snap position; back to the first at the end
        const rl = r.getBoundingClientRect().left;
        const pos = (c: HTMLElement) => c.getBoundingClientRect().left - rl + r.scrollLeft - pad;
        const next = cs.find((c) => pos(c) > r.scrollLeft + 12);
        const left = r.scrollLeft >= max - 4 || !next ? 0 : Math.min(pos(next), max);
        self = performance.now();
        r.scrollTo({ left, behavior: "smooth" });
      }, 3500);
      cleanups.push(() => clearInterval(iv));
    });
    $$<HTMLElement>("[data-journey]").forEach((tr) => {
      const upd = () => {
        const r = tr.getBoundingClientRect(), vh = innerHeight;
        tr.style.setProperty("--p", (RM ? 1 : clamp((vh * 0.75 - r.top) / (r.height + vh * 0.25), 0, 1)).toFixed(3));
      };
      on(window, "scroll", upd, { passive: true });
      on(window, "resize", upd);
      upd();
    });

    return () => cleanups.forEach((f) => f());
  }, [root, key]);
}
