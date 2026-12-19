import { Link } from "react-router-dom";
import { Split } from "../components/Split";
import { Arrow } from "../components/Icon";
import { WarrantyCertificate } from "../components/WarrantyCertificate";
import type { Tone } from "../lib/types";

const STEPS = [
  { t: "Discover", d: "A quick call to learn your business, guests and goals." },
  { t: "Plan & quote", d: "A clear scope, price and launch date, in writing." },
  { t: "Design", d: "Clear flows and screens your guests love." },
  { t: "Build", d: "Clean, tested code on modern cloud." },
  { t: "Launch", d: "A smooth go-live with training for your team." },
  { t: "Warranty & support", d: "A signed warranty certificate and a dedicated team." },
];

/** "How we work": six steps from first call to warranty, with a sample warranty certificate. */
export function Process({ tone }: { tone: Tone }) {
  return (
    <section className={`${tone} sect`} id="process">
      <div className="wrap">
        <div className="split2" style={{ alignItems: "end", gap: "40px" }}>
          <div className="col" style={{ gap: "22px", maxWidth: "640px" }}>
            <span className="eyebrow" data-r="">How we work</span>
            <Split as="h2" className="h2">From a quick call to a signed warranty.</Split>
            <p className="lead" data-r="" data-d=".15">
              No surprises. You know the scope, the price and the launch date before we start, and you get a written warranty when we hand over.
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
