import { useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../lib/asset";
import { Split } from "../components/Split";
import { Testimonials } from "../components/Testimonials";
import { VideoReviews } from "../components/VideoReviews";
import { CtaSection } from "../components/CtaSection";
import { ClientWall } from "../sections/ClientLogos";
import { OverseasNote } from "../sections/Trust";


function Intro() {
  return (
    <section className="hero dark" style={{ minHeight: "auto", padding: "170px 0 110px" }}>
      <div className="aurora">
        <i />
        <i />
        <i />
      </div>
      <div className="gridbg" />
      <div className="wrap ">
        <div className="col" style={{ gap: "26px", position: "relative", zIndex: "2", maxWidth: "1000px" }}>
          <span className="eyebrow" data-r="">Selected work</span>
          <Split as="h1" className="h1">{"Travel brands we’ve put "}<span className="grad">online.</span></Split>
          <p className="lead" data-r="" data-d=".3" style={{ maxWidth: "640px" }}>
            Tour operators, transfer companies, wellness retreats and more, in Sri Lanka and abroad.
          </p>
          <div className="row" data-r="" data-d=".4" style={{ gap: "14px", flexWrap: "wrap" }}>
            <div className="col" style={{ gap: "4px" }}>
              <span className="d grad" style={{ fontSize: "48px", letterSpacing: "-.04em" }}>
                <span data-count="8" data-suf="+">8+</span>
              </span>
              <span className="small">years in tech</span>
            </div>
            <div className="col" style={{ gap: "4px" }}>
              <span className="d grad" style={{ fontSize: "48px", letterSpacing: "-.04em" }}>
                <span data-count="287" data-suf="+">287+</span>
              </span>
              <span className="small">happy clients</span>
            </div>
            <div className="col" style={{ gap: "4px" }}>
              <span className="d grad" style={{ fontSize: "48px", letterSpacing: "-.04em" }}>
                <span data-count="4" data-suf="+">4+</span>
              </span>
              <span className="small">countries</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type Filter = "all" | "tourism" | "web" | "apps" | "systems";

function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = (cat: string) => (filter === "all" || cat.includes(filter) ? "pj" : "pj hide");
  return (
    <section className="light sect">
      <div className="wrap">
        <div className="row" style={{ justifyContent: "space-between", gap: "20px", flexWrap: "wrap", alignItems: "center" }}>
          <div className="filters" role="group" aria-label="Filter projects">
            <button onClick={() => setFilter("all")} aria-pressed={filter === "all"}>All</button>
            <button onClick={() => setFilter("tourism")} aria-pressed={filter === "tourism"}>Tourism</button>
            <button onClick={() => setFilter("web")} aria-pressed={filter === "web"}>Websites</button>
            <button onClick={() => setFilter("apps")} aria-pressed={filter === "apps"}>Apps</button>
            <button onClick={() => setFilter("systems")} aria-pressed={filter === "systems"}>Systems</button>
          </div>
        </div>
        <div className="grid2" style={{ marginTop: "48px", rowGap: "64px" }}>
          <div className={shown("tourism")} data-cat="tourism" data-r="" data-d="0.0">
            <a href="https://www.ceylonloop.lk/" target="_blank" rel="noopener noreferrer" className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("cut/proj-01-ceylon-loop.webp")} alt="Ceylon Loop website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Tourism</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>Ceylon Loop</h3>
                  <p className="small">
                    Airport transfers, safaris, cooking classes and village tours, with instant pricing and WhatsApp booking.
                  </p>
                </div>
                <span className="ico sm go" style={{ boxShadow: "none" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </a>
          </div>
          <div className={shown("tourism")} data-cat="tourism" data-r="" data-d="0.08">
            <a href="https://fasttracktravels.lk" target="_blank" rel="noopener noreferrer" className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("cut/proj-02-fast-track-travels.webp")} alt="Fast Track Travels website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Tourism</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>Fast Track Travels</h3>
                  <p className="small">Tour packages, destination pages and a vehicle fleet gallery with one-tap WhatsApp.</p>
                </div>
                <span className="ico sm go" style={{ boxShadow: "none" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </a>
          </div>
          <div className={shown("tourism")} data-cat="tourism" data-r="" data-d="0.0">
            <a href="https://rolltriptours.com" target="_blank" rel="noopener noreferrer" className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("cut/proj-03-roll-trips-tours.webp")} alt="Roll Trips Tours website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Tourism</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>Roll Trips Tours</h3>
                  <p className="small">Private guided tours and 5–14 day packages with reviews and a WhatsApp flow.</p>
                </div>
                <span className="ico sm go" style={{ boxShadow: "none" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </a>
          </div>
          <div className={shown("tourism")} data-cat="tourism" data-r="" data-d="0.08">
            <a href="https://setharana.com" target="_blank" rel="noopener noreferrer" className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("cut/proj-04-seth-arana-ayurveda.webp")} alt="Seth Arana Ayurveda website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Wellness tourism</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>Seth Arana Ayurveda</h3>
                  <p className="small">A wellness centre site for treatments, doctors, branches and articles.</p>
                </div>
                <span className="ico sm go" style={{ boxShadow: "none" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </a>
          </div>
          <div className={shown("systems")} data-cat="systems" data-r="" data-d="0.0">
            <a href="https://booking-front-alpha.vercel.app/" target="_blank" rel="noopener noreferrer" className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("cut/proj-05-cricket-hub.webp")} alt="Cricket Hub website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Booking</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>Cricket Hub</h3>
                  <p className="small">Indoor court booking system.</p>
                </div>
                <span className="ico sm go" style={{ boxShadow: "none" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </a>
          </div>
          <div className={shown("systems")} data-cat="systems" data-r="" data-d="0.08">
            <a href="https://wefixnow.co.nz/" target="_blank" rel="noopener noreferrer" className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("cut/proj-06-fixnow.webp")} alt="FixNow website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Web app</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>FixNow</h3>
                  <p className="small">Property maintenance platform, New Zealand.</p>
                </div>
                <span className="ico sm go" style={{ boxShadow: "none" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </a>
          </div>
          <div className={shown("apps")} data-cat="apps" data-r="" data-d="0.0">
            <article className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("cut/proj-07-salon-manali-app.webp")} alt="Salon Manali App website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Mobile app</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>Salon Manali App</h3>
                  <p className="small">Customization app with 3D previews.</p>
                </div>
              </div>
            </article>
          </div>
          <div className={shown("web")} data-cat="web" data-r="" data-d="0.08">
            <article className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("cut/proj-08-seth-arana-coming-soon.webp")} alt="Seth Arana Launch website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Web</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>Seth Arana Launch</h3>
                  <p className="small">Coming-soon page.</p>
                </div>
              </div>
            </article>
          </div>
          <div className={shown("web")} data-cat="web" data-r="" data-d="0.0">
            <article className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("cut/proj-09-salon-manali-site.webp")} alt="Salon Manali website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Web</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>Salon Manali</h3>
                  <p className="small">Public website.</p>
                </div>
              </div>
            </article>
          </div>
          <div className={shown("web")} data-cat="web" data-r="" data-d="0.08">
            <article className="proj col" style={{ gap: "16px" }} data-tilt="5">
              <div className="shot">
                <img src={asset("proj-10-sl-agro-tech.webp")} alt="SL Agro Tech website shown on laptop and phone" loading="lazy" draggable="false" />
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div className="col" style={{ gap: "8px" }}>
                  <span className="tag">Web</span>
                  <h3 className="h3" style={{ fontSize: "26px" }}>SL Agro Tech</h3>
                  <p className="small">Agriculture technology website.</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function MarketingWall() {
  return (
    <section className="dark" data-fixed="dark" style={{ position: "relative", overflow: "hidden" }} id="marketing">
      <div className="wall" aria-hidden="true">
        <div className="plane">
          <div className="colm">
            <img src={asset("social-01.webp")} alt="" loading="lazy" />
            <img src={asset("social-02.webp")} alt="" loading="lazy" />
            <img src={asset("social-03.webp")} alt="" loading="lazy" />
            <img src={asset("social-04.webp")} alt="" loading="lazy" />
            <img src={asset("social-05.webp")} alt="" loading="lazy" />
            <img src={asset("social-01.webp")} alt="" loading="lazy" />
            <img src={asset("social-02.webp")} alt="" loading="lazy" />
            <img src={asset("social-03.webp")} alt="" loading="lazy" />
            <img src={asset("social-04.webp")} alt="" loading="lazy" />
            <img src={asset("social-05.webp")} alt="" loading="lazy" />
          </div>
          <div className="colm">
            <img src={asset("social-04.webp")} alt="" loading="lazy" />
            <img src={asset("social-05.webp")} alt="" loading="lazy" />
            <img src={asset("social-06.webp")} alt="" loading="lazy" />
            <img src={asset("social-07.webp")} alt="" loading="lazy" />
            <img src={asset("social-08.webp")} alt="" loading="lazy" />
            <img src={asset("social-04.webp")} alt="" loading="lazy" />
            <img src={asset("social-05.webp")} alt="" loading="lazy" />
            <img src={asset("social-06.webp")} alt="" loading="lazy" />
            <img src={asset("social-07.webp")} alt="" loading="lazy" />
            <img src={asset("social-08.webp")} alt="" loading="lazy" />
          </div>
          <div className="colm">
            <img src={asset("social-07.webp")} alt="" loading="lazy" />
            <img src={asset("social-08.webp")} alt="" loading="lazy" />
            <img src={asset("social-09.webp")} alt="" loading="lazy" />
            <img src={asset("social-10.webp")} alt="" loading="lazy" />
            <img src={asset("social-11.webp")} alt="" loading="lazy" />
            <img src={asset("social-07.webp")} alt="" loading="lazy" />
            <img src={asset("social-08.webp")} alt="" loading="lazy" />
            <img src={asset("social-09.webp")} alt="" loading="lazy" />
            <img src={asset("social-10.webp")} alt="" loading="lazy" />
            <img src={asset("social-11.webp")} alt="" loading="lazy" />
          </div>
          <div className="colm">
            <img src={asset("social-10.webp")} alt="" loading="lazy" />
            <img src={asset("social-11.webp")} alt="" loading="lazy" />
            <img src={asset("social-12.webp")} alt="" loading="lazy" />
            <img src={asset("social-01.webp")} alt="" loading="lazy" />
            <img src={asset("social-02.webp")} alt="" loading="lazy" />
            <img src={asset("social-10.webp")} alt="" loading="lazy" />
            <img src={asset("social-11.webp")} alt="" loading="lazy" />
            <img src={asset("social-12.webp")} alt="" loading="lazy" />
            <img src={asset("social-01.webp")} alt="" loading="lazy" />
            <img src={asset("social-02.webp")} alt="" loading="lazy" />
          </div>
          <div className="colm">
            <img src={asset("social-01.webp")} alt="" loading="lazy" />
            <img src={asset("social-02.webp")} alt="" loading="lazy" />
            <img src={asset("social-03.webp")} alt="" loading="lazy" />
            <img src={asset("social-04.webp")} alt="" loading="lazy" />
            <img src={asset("social-05.webp")} alt="" loading="lazy" />
            <img src={asset("social-01.webp")} alt="" loading="lazy" />
            <img src={asset("social-02.webp")} alt="" loading="lazy" />
            <img src={asset("social-03.webp")} alt="" loading="lazy" />
            <img src={asset("social-04.webp")} alt="" loading="lazy" />
            <img src={asset("social-05.webp")} alt="" loading="lazy" />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg,rgba(3,8,23,.96) 0%,rgba(3,8,23,.75) 38%,rgba(3,8,23,0) 70%)", pointerEvents: "none" }} />
      <div className="wrap" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", pointerEvents: "none" }}>
        <div className="col" style={{ gap: "22px", maxWidth: "560px", pointerEvents: "auto" }}>
          <span className="eyebrow" data-r="">Digital marketing for travel</span>
          <Split as="h2" className="h1">{"Campaigns that make people "}<span className="grad-warm">book the trip.</span></Split>
          <p className="lead" data-r="" data-d=".2">
            Tour package posters, day-tour promos, safari and transfer offers, and brand stories made for Instagram, Facebook and TikTok.
          </p>
          <div className="row" style={{ gap: "8px", flexWrap: "wrap" }} data-r="" data-d=".3">
            <span className="chip">Strategy</span>
            <span className="chip">Design</span>
            <span className="chip">Content</span>
            <span className="chip">Campaigns</span>
          </div>
          <Link to="/contact" className="btn c" data-r="" data-d=".4" style={{ alignSelf: "flex-start" }}>
            {"Plan a campaign "}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <Intro />
      <ProjectGrid />
      <ClientWall />
      <OverseasNote tone="mist" />
      <MarketingWall />
      <Testimonials tone="mist" />
      <VideoReviews tone="mist" />
      <CtaSection />
    </>
  );
}
