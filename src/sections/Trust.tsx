import { Link } from "react-router-dom";
import { Arrow } from "../components/Icon";
import { WaIcon } from "../components/WhatsAppButton";
import { CONTACT } from "../data/company";
import type { Tone } from "../lib/types";

/** Live client sites anyone can open and test. */
const LIVE = [
  { name: "Ceylon Loop", href: "http://ceylonloop.lk/", what: "Transfers, safaris and tours" },
  { name: "Fast Track Travels", href: "https://fasttracktravels.lk", what: "Tour packages and fleet" },
  { name: "Roll Trips Tours", href: "https://rolltriptours.com", what: "Private guided tours" },
  { name: "Seth Arana Ayurveda", href: "https://setharana.com", what: "Ayurveda wellness" },
  { name: "FixNow, New Zealand", href: "https://wefixnow.co.nz/", what: "Property maintenance" },
];

const Ext = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/** "Don't trust our words. Check our results." Live sites people can open, plus reviews. */
export function ProofBand({ tone = "mist", reviewsHref = "#reviews" }: { tone?: Tone; reviewsHref?: string }) {
  return (
    <section className={`${tone} sect proof-sect`}>
      <div className="wrap">
        <div className="proof-band">
          <div className="col proof-copy" style={{ gap: "18px" }}>
            <span className="eyebrow" data-r="">Proof, not promises</span>
            <h2 className="h2" data-r="" data-d=".05">
              Don’t trust our words. <span className="grad">Check our results.</span>
            </h2>
            <p className="lead" data-r="" data-d=".1">
              Every project we show is live. Open the websites, try the booking and WhatsApp flows on your phone, and read what the owners say. Then decide.
            </p>
            <div className="row proof-cta" data-r="" data-d=".15">
              <Link to="/work" className="btn p">
                See all our work <Arrow />
              </Link>
              {reviewsHref.startsWith("#") ? (
                <a href={reviewsHref} className="btn g">
                  Read client reviews
                </a>
              ) : (
                <Link to={reviewsHref} className="btn g">
                  Read client reviews
                </Link>
              )}
            </div>
          </div>
          <ul className="proof-live" data-r="" data-d=".1">
            <li className="proof-live-k">Live now · tap to open</li>
            {LIVE.map((l) => (
              <li key={l.name}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  <span className="pl-dot" aria-hidden="true" />
                  <span className="col" style={{ gap: "2px", minWidth: 0 }}>
                    <b>{l.name}</b>
                    <span className="small">{l.what}</span>
                  </span>
                  <Ext />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** For businesses outside Sri Lanka: ask for samples that match their market. */
export function OverseasNote({ tone = "light" }: { tone?: Tone }) {
  return (
    <section className={`${tone} overseas-sect`}>
      <div className="wrap">
        <div className="overseas" data-r="">
          <span className="ov-ico" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </span>
          <div className="col" style={{ gap: "8px", minWidth: 0 }}>
            <h2 className="h3">Outside Sri Lanka? Ask for samples from your market.</h2>
            <p className="small" style={{ fontSize: "15px" }}>
              Most of our travel work is for Sri Lankan brands, and we also build for businesses in the UK, Australia and New Zealand. Tell us where you are and what you sell, and we’ll send you examples that match your market.
            </p>
          </div>
          <div className="row ov-cta">
            <a
              className="btn wa-btn"
              href={CONTACT.whatsappChat("Hi Trex Labs, my business is based in (country). Could you share samples that fit my market?")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WaIcon size={20} /> Ask for samples
            </a>
            <a className="btn g" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Samples for my market")}`}>
              Email us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * What the map and "Get directions" search for. Trex Labs isn't on Google Maps yet, so this shows Nugegoda.
 * Once the office has a Google Business Profile (or to pin the exact building), put the full street address
 * here, e.g. "No. 12, Example Road, Nugegoda, Sri Lanka".
 */
const MAP_Q = "Nugegoda, Sri Lanka";

/** Visit the office: location, map and booking an appointment. */
export function VisitOffice({ tone = "light" }: { tone?: Tone }) {
  return (
    <section className={`${tone} sect`} id="visit" style={{ scrollMarginTop: "80px" }}>
      <div className="wrap visit">
        <div className="col" style={{ gap: "22px" }}>
          <span className="eyebrow" data-r="">Visit us</span>
          <h2 className="h2" data-r="" data-d=".05">
            Come and meet the team in <span className="grad">Nugegoda.</span>
          </h2>
          <p className="lead" data-r="" data-d=".1">
            Prefer to talk face to face? Book a visit and we’ll make sure the right people are there to meet you. Bring your ideas; the first meeting is free and you’re never obliged to buy.
          </p>
          <ul className="visit-facts" data-r="" data-d=".15">
            <li>
              <span>Office</span>
              <b>Trex Labs (Pvt) Ltd, {CONTACT.office}</b>
            </li>
            <li>
              <span>Visits</span>
              <b>By appointment</b>
            </li>
            <li>
              <span>Phone</span>
              <b>
                <a href={CONTACT.callHref}>{CONTACT.mobile}</a> · <a href="tel:+94114917060">{CONTACT.phone}</a>
              </b>
            </li>
          </ul>
          <div className="row visit-cta" data-r="" data-d=".2">
            <a
              className="btn wa-btn"
              href={CONTACT.whatsappChat("Hi Trex Labs, I'd like to visit your office. My preferred day and time: ")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WaIcon size={20} /> Book a visit
            </a>
            <a className="btn g" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_Q)}`} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </div>
        </div>
        <div className="visit-map" data-r="scale" data-d=".1">
          <iframe
            title="Map showing the Trex Labs office in Nugegoda, Sri Lanka"
            src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_Q)}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
