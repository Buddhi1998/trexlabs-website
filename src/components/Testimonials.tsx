import { useCallback, useEffect, useState } from "react";
import { Split } from "./Split";
import { Arrow } from "./Icon";
import { TESTIMONIALS } from "../data/testimonials";
import { prefersReducedMotion } from "../lib/motion";

const INTERVAL = 7000;

/** Rotating client quotes with arrows and progress dots. Pauses for reduced-motion users. */
export function Testimonials({ tone = "light" }: { tone?: "light" | "mist" }) {
  const [i, setI] = useState(0);
  const n = TESTIMONIALS.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setTimeout(() => go(i + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [i, go]);

  return (
    <section className={`${tone} sect`} id="reviews">
      <div className="wrap">
        <div className="split2" style={{ alignItems: "start" }}>
          <div className="col" style={{ gap: "28px" }}>
            <div className="col" style={{ gap: "22px", maxWidth: "520px" }}>
              <span className="eyebrow" data-r="">Real client reviews</span>
              <Split as="h2" className="h2">Real founders, real results, in their own words.</Split>
            </div>
            <div className="row" style={{ gap: "10px" }} data-r="">
              <button className="btn g sm" aria-label="Previous quote" onClick={() => go(i - 1)} style={{ width: 48, padding: 0, height: 48, transform: "scaleX(-1)" }}>
                <Arrow />
              </button>
              <button className="btn g sm" aria-label="Next quote" onClick={() => go(i + 1)} style={{ width: 48, padding: 0, height: 48 }}>
                <Arrow />
              </button>
            </div>
          </div>
          <div className="col" style={{ gap: "30px" }} data-r="">
            <div className="quotes" aria-live="polite">
              {TESTIMONIALS.map((t, k) => (
                <figure className={"quote" + (k === i ? " on" : "")} key={t.name} aria-hidden={k !== i}>
                  <blockquote className="qtext">“{t.quote}”</blockquote>
                  <figcaption className="row" style={{ gap: "16px", alignItems: "center", marginTop: "34px" }}>
                    <span className="av">{t.initials}</span>
                    <span className="col">
                      <b style={{ fontWeight: 600 }}>{t.name}</b>
                      <span className="small">{t.role}</span>
                    </span>
                    <span className="verified">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                      Trex Labs client
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="dots">
              {TESTIMONIALS.map((t, k) => (
                // `key` includes the index so the progress bar restarts each time a dot becomes active
                <button key={t.name + (k === i ? i : "")} className={k === i ? "on" : undefined} aria-label={`Show quote ${k + 1}`} aria-current={k === i} onClick={() => go(k)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
