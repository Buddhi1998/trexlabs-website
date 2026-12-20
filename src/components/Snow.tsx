import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; r: number; v: number; ph: number; sw: number; a: number; layer: 0 | 1 | 2 };

/** Depth layers: far (fine, slow), middle (crisp), near (few, large, soft and out of focus). */
const LAYERS = [
  { share: 0.5, r: [0.6, 1.2], v: [10, 22], a: [0.3, 0.5], par: 0.04, sway: 8 },
  { share: 0.42, r: [1.3, 2.3], v: [22, 42], a: [0.6, 0.9], par: 0.14, sway: 14 },
  { share: 0.08, r: [4, 7.5], v: [42, 70], a: [0.22, 0.34], par: 0.34, sway: 22 },
] as const;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/** A round, soft-edged flake drawn once and stamped many times (much faster than drawing each flake). */
function sprite(light: boolean, soft: boolean) {
  const s = 64, c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  if (light) {
    // On light pages white would vanish, so flakes are a soft, frosty blue-silver.
    grad.addColorStop(0, "rgba(150,178,232,1)");
    grad.addColorStop(soft ? 0.2 : 0.42, "rgba(160,186,236,.9)");
    grad.addColorStop(1, "rgba(170,194,240,0)");
  } else {
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(soft ? 0.15 : 0.45, "rgba(255,255,255,.95)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  return c;
}

/**
 * Snowfall across the whole site in the Christmas season (html.xmas, set before first paint by
 * /js/boot-head.js). Three depths of flakes; scrolling moves near flakes a little more than far ones, so it
 * feels like moving through the snow. A quick mouse move blows them like a breeze. Sleeps while the tab is
 * hidden; never runs for visitors who prefer reduced motion or have data saver on.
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

    let w = 0, h = 0, flakes: Flake[] = [];
    let raf = 0, last = 0, wind = 0, windTarget = 0, lastX = -1, lastScroll = window.scrollY;
    let theme = "";
    let sprites: HTMLCanvasElement[] = [];

    const make = (layer: 0 | 1 | 2, spread: boolean): Flake => {
      const L = LAYERS[layer];
      return {
        x: Math.random() * w,
        y: spread ? Math.random() * h : -12 - Math.random() * 60,
        r: rnd(L.r[0], L.r[1]),
        v: rnd(L.v[0], L.v[1]),
        ph: Math.random() * Math.PI * 2,
        sw: rnd(0.4, 1.4),
        a: rnd(L.a[0], L.a[1]),
        layer,
      };
    };

    const size = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const total = Math.min(Math.round((w * h) / 9000), w < 640 ? 70 : 170);
      flakes = [];
      LAYERS.forEach((L, i) => {
        for (let k = 0; k < Math.round(total * L.share); k++) flakes.push(make(i as 0 | 1 | 2, true));
      });
    };

    const draw = (now: number) => {
      raf = 0;
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      if (root.dataset.theme !== theme) {
        theme = root.dataset.theme || "dark";
        const light = theme === "light";
        sprites = [sprite(light, false), sprite(light, false), sprite(light, true)];
      }
      // Scrolling carries the snow with the page a little, nearer flakes more.
      const sy = window.scrollY, dy = sy - lastScroll;
      lastScroll = sy;
      wind += (windTarget - wind) * Math.min(dt * 2, 1);
      windTarget *= Math.pow(0.2, dt);
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        const L = LAYERS[f.layer];
        f.ph += dt * f.sw;
        f.y += f.v * dt - dy * L.par;
        f.x += (Math.sin(f.ph) * L.sway + wind * (0.3 + f.layer * 0.35)) * dt;
        if (f.y > h + 12) Object.assign(f, make(f.layer, false));
        else if (f.y < -80) f.y += h + 90;
        if (f.x > w + 12) f.x -= w + 24;
        else if (f.x < -12) f.x += w + 24;
        const d = f.r * (f.layer === 2 ? 2.6 : 2.2);
        ctx.globalAlpha = f.a;
        ctx.drawImage(sprites[f.layer], f.x - d / 2, f.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1;
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!raf && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(draw);
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (lastX >= 0) windTarget = Math.max(-70, Math.min(70, windTarget + (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };

    size();
    cv.classList.add("on");
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("pointermove", onMove, { passive: true });
    wake();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
