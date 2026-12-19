import { Link } from "react-router-dom";
import { Split } from "../components/Split";
import { Arrow } from "../components/Icon";
import { WarrantyCertificate } from "../components/WarrantyCertificate";
import type { Tone } from "../lib/types";

const STEPS = [
  { t: "Free first chat", d: "We learn your business, guests and goals. No cost, no obligation to buy." },
  { t: "Written proposal", d: "Scope, price and launch date on paper. Yours to keep, whether you go ahead or not." },
  { t: "Signed agreement", d: "Only if you decide to go ahead. Everything we promised, signed by both sides." },
  { t: "Design & build", d: "Screens your guests love and tested code, with weekly updates." },
  { t: "Launch", d: "A smooth go-live with training for your team." },
  { t: "Warranty & support", d: "A signed warranty certificate from a registered company, and a dedicated team." },
];

/** "How we work": six steps from a free first chat to a signed warranty, with a sample warranty certificate. */
export function Process({ tone }: { tone: Tone }) {
  return (
    <section className={`${tone} sect`} id="process">
      <div className="wrap">
        <div className="split2" style={{ alignItems: "end", gap: "40px" }}>
          <div className="col" style={{ gap: "22px", maxWidth: "640px" }}>
            <span className="eyebrow" data-r="">How we work</span>
            <Split as="h2" className="h2">Every promise, in writing.</Split>
            <p className="lead" data-r="" data-d=".15">
              Talking to us costs nothing and commits you to nothing. When you decide to go ahead, every promise is written down and signed, so you always have proof of what we agreed: the scope, the price, the launch date and the warranty.
            </p>
          </div>
          <div className="row" style={{ gap: "12px", flexWrap: "wrap" }} data-r="">
            <Link to="/contact#quote" className="btn p">
              Get a free quote <Arrow />
            </Link>
          </div>
        </div>
        <div className="proc">
          <ol className="proc-steps">
            {STEPS.map((s, i) => (
              <li key={s.t} data-r="" data-d={(i * 0.06).toFixed(2)} className={i === STEPS.length - 1 ? "last" : undefined}>
                <span className="d grad">{String(i + 1).padStart(2, "0")}</span>
                <span className="col" style={{ gap: "6px" }}>
                  <h3 className="h4">{s.t}</h3>
                  <p className="small">{s.d}</p>
                </span>
              </li>
            ))}
          </ol>
          <div data-r="scale" data-d=".2">
            <WarrantyCertificate />
          </div>
        </div>
      </div>
    </section>
  );
}
