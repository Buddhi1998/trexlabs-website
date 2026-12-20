import { useEffect, useRef, useState } from "react";

/**
 * "Why you're missing bookings" cycle.
 * The five steps a traveller takes (hear, search, compare, ask, book) sit around a ring, with Sri Lanka's
 * 2025 tourist arrivals in the middle. Each step shows a real, sourced statistic and, in big letters,
 * the reason a business loses the booking there. The last arc (book → hear) closes the loop:
 * happy guests tell friends.
 */

export type LeakStep = {
  t: string;
  q: string;
  /** the reason the booking is lost, shown big */
  reason: string;
  stat: string;
  statText: string;
  /** optional line applying the stat to Sri Lanka's visitors */
  est?: string;
  tag: string;
  fix: string;
  src: { name: string; url: string };
  d: string;
};

const SIZE = 520;
const O = 60;
const C = SIZE / 2 - O;
const R = 140;
const GAP = 11;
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
/** Counts a figure like "2.36M", "75%" or "7×" up from zero, keeping its decimals and its sign. */
function CountUp({ value, run, ms = 1400 }: { value: string; run: boolean; ms?: number }) {
  const m = value.match(/^([^\d]*)([\d.]+)(.*)$/);
  const target = m ? parseFloat(m[2]) : 0;
  const dec = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const [v, setV] = useState(run ? 0 : target);
  useEffect(() => {
    if (!m) return;
    if (!run || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      setV(target * (1 - Math.pow(1 - k, 4)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    setV(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, run, ms]);
  if (!m) return <>{value}</>;
  return (
    <>
      {m[1]}
      {v.toFixed(dec)}
      {m[3]}
    </>
  );
}

/** The ring gets thinner step by step: fewer travellers reach a business that misses a step. */
const WIDTHS = [20, 15, 10.5, 7, 3];

export function LeakCycle({ steps, total, totalText }: { steps: LeakStep[]; total: string; totalText: string }) {
  const n = steps.length;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Play the entrance once, when the cycle first scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const st = steps[active];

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
        if (e.isIntersecting) timer = window.setInterval(() => setActive((a) => (a + 1) % n), 4600);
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
    <div className={"lc island" + (seen ? " in" : "") + (auto ? " auto" : "")} ref={root}>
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
          <circle className="lc-glow" cx={C} cy={C} r={R - 18} fill="url(#lcCore)" />
          <g className="lc-orbit">
            <circle cx={C} cy={C} r={R + 92} fill="none" />
          </g>
          <g className="lc-orbit r2">
            <circle cx={C} cy={C} r={R - 34} fill="none" />
          </g>
          {steps.map((s, i) => {
            const last = i === n - 1;
            const d = arc(ang(i, n) + GAP, ang(i + 1, n) - GAP, R);
            const w = WIDTHS[i] ?? 3;
            const on = i < active || (i === active && !last) ? " on" : "";
            return (
              <g key={s.t} className={"lc-seg" + (last ? " back" : "") + on} style={{ ["--i" as string]: i }}>
                <path className="lc-draw" d={d} fill="none" strokeWidth={last ? 3 : w} strokeLinecap="round" pathLength={last ? undefined : 1} />
                {!last &&
                  [0, 0.5].map((b) => (
                    <circle key={b} className="lc-dot" r={Math.max(1.6, w / 4)}>
                      <animateMotion dur="2.6s" begin={`${b * 2.6}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  ))}
              </g>
            );
          })}
          <path id="lcBackText" d={arc(ang(n - 1, n) + GAP, ang(n, n) - GAP, R + 26)} fill="none" />
          <text className="lc-back-t">
            <textPath href="#lcBackText" startOffset="50%" textAnchor="middle">
              Guests tell friends
            </textPath>
          </text>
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

        <div className="lc-core">
          <span className="lc-n d">
            <CountUp value={total} run={seen} ms={1800} />
          </span>
          <span className="lc-of">{totalText}</span>
        </div>

        {steps.map((s, i) => {
          const a = ang(i, n);
          const [x, y] = pt(a, R);
          const [lx, ly] = pt(a, R + 68);
          return (
            <div key={s.t}>
              <button
                type="button"
                className={"lc-node" + (i === active ? " on" : "") + (i < active ? " done" : "")}
                style={{ left: pct(x) + "%", top: pct(y) + "%", ["--i" as string]: i }}
                onClick={() => pick(i)}
                aria-pressed={i === active}
                aria-label={`${s.t}: ${s.reason}`}
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.d} />
                </svg>
              </button>
              <span className={"lc-lab" + (i === active ? " on" : "")} style={{ left: pct(lx) + "%", top: pct(ly) + "%", ["--i" as string]: i }} aria-hidden="true">
                <b>{s.t}</b>
                <em>{s.stat}</em>
              </span>
            </div>
          );
        })}
      </div>

      <div className="lc-panel">
        <div className="lc-step">
          <span>
            Step {active + 1} of {n}: {st.t}
          </span>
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
          <p className="lc-q">{st.q}</p>
          <p className="lc-why">
            <span>No booking because</span>
            <strong className="d" aria-label={st.reason}>
              {st.reason.split(" ").map((w, k) => (
                <span key={k} aria-hidden="true" style={{ ["--w" as string]: k }}>
                  {w}{" "}
                </span>
              ))}
            </strong>
          </p>
          <div className="lc-stat">
            <span className="lc-big d">
              <CountUp value={st.stat} run={seen} ms={900} />
            </span>
            <span>
              <b>{st.statText}</b>
              {st.est && <span>{st.est}</span>}
              <a href={st.src.url} target="_blank" rel="noopener noreferrer">
                Source: {st.src.name}
              </a>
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
            <button key={s.t + (i === active ? active : "")} type="button" className={i === active ? "on" : i < active ? "done" : ""} onClick={() => pick(i)} aria-label={s.t} aria-pressed={i === active}>
              <i />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
