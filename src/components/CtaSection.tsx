import { Link } from "react-router-dom";
import { Split } from "./Split";
import { GlobeLazy } from "./GlobeLazy";
import { Arrow } from "./Icon";
import { CONTACT } from "../data/company";
import { WaIcon } from "./WhatsAppButton";

/** Closing call to action with the slowly turning globe rising from the bottom edge. */
export function CtaSection({ title = "Let’s take your travel brand " }: { title?: string }) {
  return (
    <section className="dark" style={{ position: "relative", overflow: "hidden", padding: "clamp(110px,14vw,200px) 0 0" }}>
      <div className="aurora">
        <i />
        <i />
        <i />
      </div>
      <div className="wrap col center" style={{ alignItems: "center", gap: "26px", position: "relative", zIndex: 2 }}>
        <Split as="h2" className="mega" style={{ fontSize: "clamp(46px,7.4vw,120px)", maxWidth: "1100px" }}>
          {title}
          <span className="grad">everywhere.</span>
        </Split>
        <p className="lead" data-r="" data-d=".2" style={{ maxWidth: "620px" }}>
          More inquiries, more bookings, less admin. Tell us about your agency, hotel, tour company or salon and get a free quote within one working day.
        </p>
        <div className="row" data-r="" data-d=".3" style={{ gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link to="/contact#quote" className="btn p">
            Get a free quote <Arrow />
          </Link>
          <a className="btn wa-btn" href={CONTACT.whatsappChat()} target="_blank" rel="noopener noreferrer">
            <WaIcon size={20} /> Chat on WhatsApp
          </a>
          <a className="btn g" href={CONTACT.quickCallUrl} target="_blank" rel="noopener noreferrer">Quick 10-minute call</a>
        </div>
        <span className="small cta-yrs" data-r="" data-d=".35">8+ years in travel tech · 300+ clients · 4 countries</span>
      </div>
      <div style={{ position: "relative", height: "clamp(260px,34vw,460px)", marginTop: "40px" }}>
        <div className="globe-wrap" style={{ position: "absolute", left: "50%", top: 0, width: "min(1100px,130vw)", maxWidth: "none", transform: "translateX(-50%)" }} data-r="scale">
          <GlobeLazy config={{ lat: -10, lon: 100, spin: 0.06, labels: "all" }} label="Slowly rotating globe" />
        </div>
      </div>
    </section>
  );
}
