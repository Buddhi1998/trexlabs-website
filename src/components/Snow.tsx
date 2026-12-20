import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; r: number; v: number; ph: number; sw: number; a: number };

/**
 * Gentle snowfall over the home hero, shown only in the Christmas season (html.xmas, set before first paint
 * by /js/boot-head.js). Three depths: near flakes are larger, brighter and fall faster. A quick mouse move
 * nudges them like a breeze. It sleeps while the hero is off screen or the tab is hidden, and never runs for
 * visitors who prefer reduced motion or have data saver on.
 */
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const root = document.documentElement;
    if (!cv || !root.classList.contains("xmas")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1, flakes: Flake[] = [];
    let raf = 0, last = 0, onScreen = true, wind = 0, windTarget = 0, lastX = -1;

    const make = (spread: boolean): Flake => {
      const depth = Math.random();
      return {
        x: Math.random() * w,
        y: spread ? Math.random() * h : -10 - Math.random() * 40,
        r: 0.7 + depth * depth * 2.4,
        v: 14 + depth * 46,
        ph: Math.random() * Math.PI * 2,
        sw: 0.4 + Math.random() * 1.1,
        a: 0.35 + depth * 0.6,
      };
    };

    const size = () => {
      const b = cv.getBoundingClientRect();
      w = b.width;
      h = b.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const want = Math.min(Math.round((w * h) / 12000), w < 640 ? 45 : 110);
      while (flakes.length < want) flakes.push(make(true));
      flakes.length = want;
    };

    const draw = (now: number) => {
      raf = 0;
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      wind += (windTarget - wind) * Math.min(dt * 2, 1);
      windTarget *= Math.pow(0.2, dt);
      const light = root.dataset.theme === "light" && !cv.closest(".island");
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.ph += dt * f.sw;
        f.y += f.v * dt;
        f.x += (Math.sin(f.ph) * 12 + wind * (0.4 + f.r / 3)) * dt;
        if (f.y > h + 6) Object.assign(f, make(false));
        if (f.x > w + 6) f.x -= w + 12;
        else if (f.x < -6) f.x += w + 12;
        if (light) {
          // On a light background: a soft blue edge with a white core, so a flake still reads as snow.
          ctx.globalAlpha = f.a * 0.5;
          ctx.fillStyle = "rgb(120,156,230)";
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r + 1.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.fillStyle = "#fff";
        } else {
          ctx.globalAlpha = f.a * 0.85;
          ctx.fillStyle = "#fff";
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (onScreen && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!raf && onScreen && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (lastX >= 0) windTarget = Math.max(-60, Math.min(60, windTarget + (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };

    size();
    cv.classList.add("on");
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      wake();
    });
    io.observe(cv);
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("pointermove", onMove, { passive: true });
    wake();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
