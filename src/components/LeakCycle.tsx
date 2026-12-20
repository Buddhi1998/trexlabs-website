import { useEffect, useRef, useState } from "react";

/**
 * "Where your guests go" cycle.
 * Five steps a traveller takes (hear, search, compare, ask, book) arranged as a
 * ring. The ring gets thinner after every step to show how many travellers are
 * still with the business; a small red leak at each step shows the share lost
 * there. The last arc (book → hear) closes the loop: happy guests tell friends.
 * Figures are an illustration, labelled as such under the ring.
 */

export type LeakStep = {
  t: string;
  q: string;
  lose: string;
  tag: string;
  fix: string;
  d: string;
  /** travellers still with you after this step, out of 100 */
  left: number;
};

const SIZE = 520; // viewBox size
const O = 60; // margin around the ring inside the viewBox
const C = SIZE / 2 - O; // centre in ring coordinates (200)
const R = 140; // ring radius
const GAP = 11; // degrees left empty either side of a step
const ang = (i: number, n: number) => -90 + (360 / n) * i;
const pt = (a: number, r: number) => {
  const rad = (a * Math.PI) / 180;
  return [C + r * Math.cos(rad), C + r * Math.sin(rad)];
};
const pct = (v: number) => ((v + O) / SIZE) * 100;
const arc = (a1: number, a2: number, r: number) => {
  const [x1, y1] = pt(a1, r);
  const [x2, y2] = pt(a2, r);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};
const width = (left: number) => 2.5 + (left / 100) * 20;

function useTween(target: number, ms = 650) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      const cur = a + (target - a) * e;
      from.current = cur;
      setV(cur);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return Math.round(v);
}

export function LeakCycle({ steps }: { steps: LeakStep[] }) {
  const n = steps.length;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  const before = (i: number) => (i === 0 ? 100 : steps[i - 1].left);
  const st = steps[active];
  const lost = before(active) - st.left;
  const lostPct = Math.round((lost / before(active)) * 100);
  const shown = useTween(st.left);

  // Step through on its own while on screen, until the visitor takes over.
  useEffect(() => {
    if (!auto) return;
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        window.clearInterval(timer);
        if (e.isIntersecting) timer = window.setInterval(() => setActive((a) => (a + 1) % n), 3600);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [auto, n]);

  const pick = (i: number) => {
    setAuto(false);
    setActive((i + n) % n);
  };

  return (
    <div className="lc island" ref={root}>
      <div className="lc-ring">
        <svg className="lc-svg" viewBox={`${-O} ${-O} ${SIZE} ${SIZE}`} aria-hidden="true">
          <defs>
            <linearGradient id="lcFlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3D7BFF" />
              <stop offset="1" stopColor="#12E2F0" />
            </linearGradient>
            <radialGradient id="lcCore" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="rgba(26,86,219,.28)" />
              <stop offset="1" stopColor="rgba(26,86,219,0)" />
            </radialGradient>
          </defs>
          <circle cx={C} cy={C} r={R - 18} fill="url(#lcCore)" />
          {steps.map((s, i) => {
            const a1 = ang(i, n) + GAP;
            const a2 = ang(i + 1, n) - GAP;
            const last = i === n - 1;
            const d = arc(a1, a2, R);
            const w = width(s.left);
            const on = i < active || (i === active && !last) ? " on" : "";
            return (
              <g key={s.t} className={"lc-seg" + (last ? " back" : "") + on}>
                <path id={"lcp" + i} d={d} fill="none" strokeWidth={last ? 3 : w} strokeLinecap="round" />
                {!last &&
                  [0, 0.5].map((b) => (
                    <circle key={b} className="lc-dot" r={Math.max(1.6, w / 4)}>
                      <animateMotion dur="2.6s" begin={`${b * 2.6}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  ))}
              </g>
            );
          })}
          {/* the way back: happy guests tell friends */}
          <path id="lcBackText" d={arc(ang(n - 1, n) + GAP, ang(n, n) - GAP, R + 26)} fill="none" />
          <text className="lc-back-t">
            <textPath href="#lcBackText" startOffset="50%" textAnchor="middle">
              Guests tell friends
            </textPath>
          </text>
          {/* leaks: travellers lost at each step */}
          {steps.map((s, i) => {
            const a = ang(i, n) + 22;
            const [x1, y1] = pt(a, R + 14);
            const [x2, y2] = pt(a, R + 44);
            return (
              <g key={s.t} className={"lc-leak" + (i === active ? " on" : "")}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} />
                <circle r="2.6">
                  <animateMotion dur="1.8s" begin={`${i * 0.3}s`} repeatCount="indefinite" path={`M${x1} ${y1}L${x2} ${y2}`} />
                </circle>
              </g>
            );
          })}
        </svg>

        <div className="lc-core" aria-live="off">
          <span className="lc-k">{active === n - 1 ? "book with you" : "still with you"}</span>
          <span className="lc-n d">{shown}</span>
          <span className="lc-of">of 100 travellers</span>
        </div>

        {steps.map((s, i) => {
          const a = ang(i, n);
          const [x, y] = pt(a, R);
          const [lx, ly] = pt(a, R + 68);
          const drop = Math.round(((before(i) - s.left) / before(i)) * 100);
          return (
            <div key={s.t}>
              <button
                type="button"
                className={"lc-node" + (i === active ? " on" : "") + (i < active ? " done" : "")}
                style={{ left: pct(x) + "%", top: pct(y) + "%" }}
                onClick={() => pick(i)}
                aria-pressed={i === active}
                aria-label={`${s.t}: ${drop}% of travellers lost here`}
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.d} />
                </svg>
              </button>
              <span className={"lc-lab" + (i === active ? " on" : "")} style={{ left: pct(lx) + "%", top: pct(ly) + "%" }} aria-hidden="true">
                <b>{s.t}</b>
                <em>−{drop}%</em>
              </span>
            </div>
          );
        })}
      </div>

      <div className="lc-panel">
        <div className="lc-step">
          <span>Step {active + 1} of {n}</span>
          <span className="lc-ctl">
            <button type="button" onClick={() => pick(active - 1)} aria-label="Previous step">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <button type="button" onClick={() => pick(active + 1)} aria-label="Next step">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </span>
        </div>
        <div className="lc-body" key={active}>
          <h3 className="h3">{st.t}</h3>
          <p className="lc-q">{st.q}</p>
          <div className="lc-loss">
            <span className="lc-big d">−{lostPct}%</span>
            <span>
              <b>{lost} of {before(active)} travellers lost here</b>
              <span>{st.lose}</span>
            </span>
          </div>
          <p className="lc-fix">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
            <span>
              <b>We fix it with {st.tag}</b>
              {st.fix}
            </span>
          </p>
        </div>
        <div className="lc-dots" role="group" aria-label="Choose a step">
          {steps.map((s, i) => (
            <button key={s.t} type="button" className={i === active ? "on" : ""} onClick={() => pick(i)} aria-label={s.t} aria-pressed={i === active} />
          ))}
        </div>
      </div>
    </div>
  );
}
