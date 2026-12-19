import { Link } from "react-router-dom";
import { Split } from "../components/Split";
import { Arrow } from "../components/Icon";
import { WarrantyCertificate } from "../components/WarrantyCertificate";
import { CONTACT } from "../data/company";
import type { Tone } from "../lib/types";

const OUTCOMES = [
  {
    t: "More inquiries",
    d: "Websites, ads and WhatsApp flows built to turn visitors into inquiries in every market you sell to.",
    ico: "",
    path: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  },
  {
    t: "More direct bookings",
    d: "Booking engines and instant quotes, so guests book with you instead of a commission site.",
    ico: "cy",
    path: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
      </>
    ),
  },
  {
    t: "Every inquiry answered",
    d: "AI replies in seconds, 24/7, in the guest’s language. No lead waits until morning.",
    ico: "co",
    path: (
      <>
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
      </>
    ),
  },
  {
    t: "Less admin",
    d: "Quotes, itineraries and operations in one place, so your team sells instead of copying and pasting.",
    ico: "",
    path: (
      <>
        <path d="m12 2 10 5-10 5L2 7z" />
        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
      </>
    ),
  },
];

const PROMISES = [
  "Clear goals for inquiries and bookings, agreed before we start",
  "Scope, price and launch date confirmed in writing",
  "Regular updates, so you always see progress",
  "A signed warranty certificate at handover",
];

/** "What you get": the outcomes clients buy (inquiries, bookings, time back) and the written guarantee. */
export function Results({ tone }: { tone: Tone }) {
  return (
    <section className={`${tone} sect`} id="results">
      <div className="wrap">
        <div className="col" style={{ gap: "22px", maxWidth: "880px" }}>
          <span className="eyebrow" data-r="">What you get</span>
          <Split as="h2" className="h2">More inquiries. More bookings. Guaranteed results.</Split>
          <p className="lead" data-r="" data-d=".15" style={{ maxWidth: "700px" }}>
            You don’t need another website. You need guests who enquire, book and come back. Everything we build is measured against that.
          </p>
        </div>
        <div className="out-grid">
          {OUTCOMES.map((o, i) => (
            <div className="cell spot out" key={o.t} data-r="" data-d={(i * 0.06).toFixed(2)}>
              <span className={"ico sm " + o.ico}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {o.path}
                </svg>
              </span>
              <h3 className="h4">{o.t}</h3>
              <p className="small">{o.d}</p>
            </div>
          ))}
        </div>
        <div className="guar" data-r="">
          <div className="col" style={{ gap: "20px" }}>
            <span className="tag">Our guarantee</span>
            <h3 className="h3">Results you can hold us to, in writing.</h3>
            <ul className="guar-list">
              {PROMISES.map((p) => (
                <li key={p}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
            <div className="row" style={{ gap: "12px", flexWrap: "wrap", marginTop: "6px" }}>
              <Link to="/contact#quote" className="btn p">
                Get a free quote <Arrow />
              </Link>
              <a className="btn g" href={CONTACT.quickCallUrl} target="_blank" rel="noopener noreferrer">
                Quick 10-minute call
              </a>
            </div>
          </div>
          <WarrantyCertificate compact />
        </div>
      </div>
    </section>
  );
}
