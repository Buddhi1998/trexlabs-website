import { Link } from "react-router-dom";
import { asset } from "../lib/asset";
import { GlobeLazy } from "../components/GlobeLazy";
import { Scrub } from "../components/Scrub";
import { Split } from "../components/Split";
import { Testimonials } from "../components/Testimonials";
import { FaqSection } from "../components/FaqSection";
import { CtaSection } from "../components/CtaSection";
import { Platforms } from "../sections/Platforms";
import { ClientBase } from "../sections/ClientBase";
import { Technology } from "../sections/Technology";
import { Results } from "../sections/Results";
import { AiSalon } from "../sections/AiSalon";
import { ClientLogos } from "../sections/ClientLogos";
import { TourismPromo } from "../sections/TourismPromo";
import { VideoReviews } from "../components/VideoReviews";


function Hero() {
  return (
    <section className="hero dark">
      <div className="aurora">
        <i />
        <i />
        <i />
      </div>
      <div className="gridbg" />
      <div className="noise" />
      <div className="wrap hero-grid">
        <div className="col" style={{ gap: "30px", position: "relative", zIndex: "2" }}>
          <Link to="/tourism-os" className="pill" data-r="" style={{ alignSelf: "flex-start" }}>
            <span className="new">New</span>
            <span>{"Introducing "}<b>Tourism OS</b></span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Split as="h1" className="mega">{"The digital engine of "}<span className="grad">travel.</span></Split>
          <p className="lead" data-r="" data-d=".45" style={{ maxWidth: "580px" }}>
            More inquiries, more direct bookings and less admin for Sri Lanka’s inbound tour operators, DMCs, hotels and travel agencies, and travel brands worldwide. AI, websites and automation from a team with 8+ years in travel.
          </p>
          <div className="row" data-r="" data-d=".6" style={{ gap: "14px", flexWrap: "wrap" }}>
            <Link to="/contact#quote" className="btn p">
              {"Get a free quote "}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/tourism-os" className="btn g">Explore Tourism OS</Link>
          </div>
          <div className="hero-stats" data-r="" data-d=".75">
            <div className="yrs-badge">
              <span className="yrs-n grad">8+</span>
              <span className="col">
                <b>years in travel tech</b>
                <span className="small">Building for travel brands since 2018</span>
              </span>
            </div>
            <div className="col" style={{ gap: "4px" }}>
              <span className="d" style={{ fontSize: "30px", letterSpacing: "-.04em" }}>300+</span>
              <span className="small">happy clients</span>
            </div>
            <div className="col" style={{ gap: "4px" }}>
              <span className="d" style={{ fontSize: "30px", letterSpacing: "-.04em" }}>4</span>
              <span className="small">countries</span>
            </div>
          </div>
        </div>
        <div className="globe-wrap" data-r="scale" data-d=".2">
          <GlobeLazy config={{ lat: 14, lon: 92, spin: 0.08, labels: "all" }} label="Rotating globe showing Trex Labs in Sri Lanka connected to clients in the United Kingdom, Australia and New Zealand. Drag to turn it." />
          <div className="float glass island" style={{ left: "-4%", top: "16%", animationDelay: "0s" }} aria-hidden="true">
            <div className="row" style={{ gap: "12px", alignItems: "center" }}>
              <span className="wa" style={{ background: "#25D366" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9z" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
              </span>
              <div>
                <div className="t">New inquiry from London</div>
                <div className="s">7-day Sri Lanka tour for 2</div>
              </div>
            </div>
          </div>
          <div className="float glass island" style={{ right: "-2%", top: "42%", animationDelay: "1.4s" }} aria-hidden="true">
            <div className="row" style={{ gap: "12px", alignItems: "center" }}>
              <span className="wa" style={{ background: "linear-gradient(135deg,#1A56DB,#12E2F0)" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                  <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                </svg>
              </span>
              <div>
                <div className="t">AI reply sent in 4 sec</div>
                <div className="s">Itinerary and quote attached</div>
              </div>
            </div>
          </div>
          <div className="float glass island" style={{ left: "6%", bottom: "12%", animationDelay: "2.6s" }} aria-hidden="true">
            <div className="row" style={{ gap: "12px", alignItems: "center" }}>
              <span className="wa" style={{ background: "#FF6B4A" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <div>
                <div className="t">Booking confirmed</div>
                <div className="s">Yala safari · Day 5</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        Scroll
        <i />
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="dark sect" style={{ paddingBottom: "40px" }}>
      <div className="wrap">
        <Scrub as="p" className="h2 center mx" style={{ maxWidth: "1100px", fontWeight: "600" }}>
          For more than 8 years we’ve helped travel businesses win guests online with websites, apps, AI and marketing. Now we’ve put it all into one operating system.
        </Scrub>
      </div>
    </section>
  );
}

function GuestJourney() {
  return (
    <section className="light sect" id="expertise">
      <div className="wrap">
        <div>
          <div className="col" style={{ gap: "22px", maxWidth: "760px" }}>
            <span className="eyebrow" data-r="">Travel and tourism expertise</span>
            <Split as="h2" className="h2">We know every step of the guest’s journey.</Split>
            <p className="lead" data-r="" data-d=".15">
              Eight years building for travel agencies, tour operators, DMCs and hotels means we build for the whole trip, from the first daydream to the five-star review.
            </p>
          </div>
        </div>
        <div className="jn-track" data-journey="">
          <div className="jn-line">
            <i />
            <span className="jn-plane">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
            </span>
          </div>
          <div className="jn-grid">
            <article className="jn" data-r="" data-d="0.0">
              <div className="jn-top">
                <span className="jn-n">01</span>
                <span className="ico sm ">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                    <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                  </svg>
                </span>
              </div>
              <h3 className="h3">Dream</h3>
              <p className="jn-q">“Where should we go next?”</p>
              <p className="small">Travellers scroll, search and save ideas.</p>
              <ul className="jn-list">
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Scroll-stopping social campaigns</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Destination pages that rank</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Tour package posters and reels</span>
                </li>
              </ul>
            </article>
            <article className="jn" data-r="" data-d="0.08">
              <div className="jn-top">
                <span className="jn-n">02</span>
                <span className="ico sm cy">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="6" cy="19" r="3" />
                    <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                    <circle cx="18" cy="5" r="3" />
                  </svg>
                </span>
              </div>
              <h3 className="h3">Plan</h3>
              <p className="jn-q">“Can you make us a 10-day trip?”</p>
              <p className="small">They ask questions in their own language.</p>
              <ul className="jn-list">
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>AI replies in seconds, 24/7</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Itinerary builder with instant quotes</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>WhatsApp, email and web chat in one inbox</span>
                </li>
              </ul>
            </article>
            <article className="jn" data-r="" data-d="0.16">
              <div className="jn-top">
                <span className="jn-n">03</span>
                <span className="ico sm co">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="21" r="1" />
                    <circle cx="19" cy="21" r="1" />
                    <path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
                  </svg>
                </span>
              </div>
              <h3 className="h3">Book</h3>
              <p className="jn-q">“Great, let’s book it.”</p>
              <p className="small">They want a price and a booking in one tap.</p>
              <ul className="jn-list">
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Booking engines with live pricing</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Tour, hotel and transfer checkout</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>One-tap WhatsApp booking</span>
                </li>
              </ul>
            </article>
            <article className="jn" data-r="" data-d="0.24">
              <div className="jn-top">
                <span className="jn-n">04</span>
                <span className="ico sm ">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
                    <circle cx="7" cy="18" r="2" />
                    <path d="M9 18h5" />
                    <circle cx="16" cy="18" r="2" />
                  </svg>
                </span>
              </div>
              <h3 className="h3">Travel</h3>
              <p className="jn-q">“Our driver is waiting at arrivals.”</p>
              <p className="small">Every pickup, guide and room has to run on time.</p>
              <ul className="jn-list">
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Driver, guide and hotel scheduling</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>AI concierge and call agents</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Guest apps with every detail</span>
                </li>
              </ul>
            </article>
            <article className="jn" data-r="" data-d="0.32">
              <div className="jn-top">
                <span className="jn-n">05</span>
                <span className="ico sm cy">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                  </svg>
                </span>
              </div>
              <h3 className="h3">Share</h3>
              <p className="jn-q">“Best trip of our lives.”</p>
              <p className="small">Happy guests leave reviews and come back.</p>
              <ul className="jn-list">
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Review requests after every trip</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Repeat-guest offers</span>
                </li>
                <li>
                  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Insights on what sells</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
        <div className="row jn-for" data-r="">
          <span className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
            </svg>
            {" Travel agencies"}
          </span>
          <span className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3z" />
              <path d="M9 3v15M15 6v15" />
            </svg>
            {" Tour operators and DMCs"}
          </span>
          <span className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21V7l9-4 9 4v14" />
              <path d="M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01" />
            </svg>
            {" Hotels and resorts"}
          </span>
          <span className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 17h2v-4l-2-5H5L3 13v4h2" />
              <circle cx="7.5" cy="17.5" r="2" />
              <circle cx="16.5" cy="17.5" r="2" />
              <path d="M9.5 17.5h5" />
            </svg>
            {" Transfers and safaris"}
          </span>
          <span className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            {" Wellness and Ayurveda"}
          </span>
          <span className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
            </svg>
            {" Restaurants and experiences"}
          </span>
        </div>
      </div>
    </section>
  );
}

function TourismOsShowcase() {
  return (
    <section className="dark sect" style={{ overflow: "hidden", paddingTop: "80px" }}>
      <div className="aurora" style={{ opacity: ".6" }}>
        <i />
        <i />
        <i />
      </div>
      <div className="wrap">
        <div className="col center mx" style={{ gap: "24px", alignItems: "center", maxWidth: "900px" }}>
          <span className="eyebrow" data-r="">Our flagship product</span>
          <Split as="h2" className="mega"><span className="grad">Tourism OS.</span></Split>
          <p className="lead" data-r="" data-d=".2">
            The operating system for travel agencies. Every inquiry answered, every itinerary built, every booking run on autopilot.
          </p>
          <div className="row" data-r="" data-d=".3" style={{ gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
            <Link to="/tourism-os" className="btn p">
              {"Discover Tourism OS "}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/tourism-os#demo" className="btn g">Book a demo</Link>
          </div>
        </div>
        <div className="stage" style={{ marginTop: "70px" }}>
          <div className="device island">
            <div className="scale-box" data-w="1120" data-h="660" style={{ aspectRatio: "1120 / 660" }}>
              <div className="inner">
                <div style={{ width: "1120px", height: "660px", borderRadius: "28px", padding: "10px", background: "linear-gradient(160deg,rgba(255,255,255,.18),rgba(255,255,255,.04))", border: "1px solid rgba(255,255,255,.16)", boxShadow: "0 60px 120px rgba(0,0,0,.55),0 0 0 1px rgba(18,226,240,.08),0 0 80px rgba(26,86,219,.35)" }}>
                  <div style={{ width: "100%", height: "100%", borderRadius: "20px", background: "#071233", overflow: "hidden", display: "flex" }}>
                    <div className="col" style={{ width: "68px", flex: "none", alignItems: "center", gap: "10px", padding: "18px 0", borderRight: "1px solid rgba(255,255,255,.06)", background: "#050E29" }}>
                      <div className="tos-logo" title="Trex Labs">
                        <img src={asset("trex-mark-on-dark.webp")} alt="Trex Labs" width={30} height={30} />
                      </div>
                      <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(145deg,#1A56DB,#12E2F0)" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 12h-6l-2 3h-4l-2-3H2" />
                          <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
                        </svg>
                      </div>
                      <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="6" cy="19" r="3" />
                          <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                          <circle cx="18" cy="5" r="3" />
                        </svg>
                      </div>
                      <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="18" rx="2" />
                          <path d="M16 2v4M8 2v4M3 10h18" />
                        </svg>
                      </div>
                      <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
                          <circle cx="7" cy="18" r="2" />
                          <path d="M9 18h5" />
                          <circle cx="16" cy="18" r="2" />
                        </svg>
                      </div>
                      <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 3v18h18" />
                          <path d="m19 9-5 5-4-4-3 3" />
                        </svg>
                      </div>
                      <div style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      </div>
                    </div>
                    <div className="col" style={{ flex: "1" }}>
                      <div className="row" style={{ height: "58px", alignItems: "center", justifyContent: "space-between", padding: "0 22px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                        <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                          <span style={{ font: "700 15px/1 Sora", color: "#fff" }}>Tourism OS</span>
                          <span style={{ font: "600 10px/1 Inter", color: "#12E2F0", padding: "4px 8px", borderRadius: "6px", background: "rgba(18,226,240,.12)" }}>
                            AI ON
                          </span>
                          <span className="mk-lk">
                            <img src={asset("flag-lk.png")} alt="" width={16} height={11} />
                            Inbound · Sri Lanka
                          </span>
                        </div>
                        <div className="row" style={{ gap: "8px", alignItems: "center", width: "300px", height: "34px", borderRadius: "10px", background: "rgba(255,255,255,.05)", padding: "0 12px" }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6F82A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                          </svg>
                          <span style={{ font: "400 12px/1 Inter", color: "#6F82A8" }}>Search guests, trips, bookings</span>
                        </div>
                        <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                          <span style={{ width: "32px", height: "32px", borderRadius: "50%", background: "linear-gradient(135deg,#FF6B4A,#FFB27A)" }} />
                        </div>
                      </div>
                      <div className="row" style={{ flex: "1" }}>
                        <div className="col" style={{ width: "290px", flex: "none", padding: "16px 12px", gap: "4px", borderRight: "1px solid rgba(255,255,255,.06)" }}>
                          <div className="row" style={{ justifyContent: "space-between", alignItems: "center", padding: "0 6px 10px" }}>
                            <span style={{ font: "600 14px/1 Sora", color: "#fff" }}>Unified inbox</span>
                            <span style={{ font: "600 11px/1 Inter", color: "#fff", padding: "4px 8px", borderRadius: "999px", background: "#FF6B4A" }}>
                              24 new
                            </span>
                          </div>
                          <div style={{ padding: "12px 14px", borderRadius: "12px", background: "rgba(26,86,219,.22)", border: "1px solid rgba(61,123,255,.45)" }}>
                            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                              <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                                {"Sarah Mitchell "}
                                <span style={{ color: "#6F82A8", fontWeight: "500" }}>· UK</span>
                              </span>
                              <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>2m</span>
                            </div>
                            <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                              <span style={{ font: "600 10px/1 Inter", color: "#25D366", padding: "4px 7px", borderRadius: "6px", background: "#25D36622" }}>
                                WhatsApp
                              </span>
                              <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                                7-day Sri Lanka tour for 2 in March?
                              </span>
                            </div>
                          </div>
                          <div style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid transparent" }}>
                            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                              <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                                {"Daniel Kruger "}
                                <span style={{ color: "#6F82A8", fontWeight: "500" }}>· AU</span>
                              </span>
                              <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>8m</span>
                            </div>
                            <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                              <span style={{ font: "600 10px/1 Inter", color: "#3D7BFF", padding: "4px 7px", borderRadius: "6px", background: "#3D7BFF22" }}>
                                Email
                              </span>
                              <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                                Can you add a safari at Yala?
                              </span>
                            </div>
                          </div>
                          <div style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid transparent" }}>
                            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                              <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                                {"Aiko Tanaka "}
                                <span style={{ color: "#6F82A8", fontWeight: "500" }}>· JP</span>
                              </span>
                              <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>15m</span>
                            </div>
                            <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                              <span style={{ font: "600 10px/1 Inter", color: "#12E2F0", padding: "4px 7px", borderRadius: "6px", background: "#12E2F022" }}>
                                Web form
                              </span>
                              <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                                Family trip, 4 pax, Ella and the south coast
                              </span>
                            </div>
                          </div>
                          <div style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid transparent" }}>
                            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                              <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                                {"Liam O’Connor "}
                                <span style={{ color: "#6F82A8", fontWeight: "500" }}>· NZ</span>
                              </span>
                              <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>32m</span>
                            </div>
                            <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                              <span style={{ font: "600 10px/1 Inter", color: "#E1306C", padding: "4px 7px", borderRadius: "6px", background: "#E1306C22" }}>
                                Instagram
                              </span>
                              <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                                Airport pickup from CMB on Friday
                              </span>
                            </div>
                          </div>
                          <div style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid transparent" }}>
                            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                              <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>
                                {"Priya Shah "}
                                <span style={{ color: "#6F82A8", fontWeight: "500" }}>· IN</span>
                              </span>
                              <span style={{ font: "500 11px/1 Inter", color: "#6F82A8" }}>1h</span>
                            </div>
                            <div className="row" style={{ gap: "8px", alignItems: "center", marginTop: "8px" }}>
                              <span style={{ font: "600 10px/1 Inter", color: "#25D366", padding: "4px 7px", borderRadius: "6px", background: "#25D36622" }}>
                                WhatsApp
                              </span>
                              <span style={{ font: "400 12px/1.2 Inter", color: "#9FB0D0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "170px" }}>
                                Honeymoon package, 6 nights
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="col" style={{ flex: "1", padding: "18px 20px", gap: "14px", borderRight: "1px solid rgba(255,255,255,.06)" }}>
                          <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                            <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg,#3D7BFF,#12E2F0)", font: "700 12px/34px Sora", color: "#fff", textAlign: "center" }}>
                              SM
                            </span>
                            <div className="col" style={{ gap: "3px" }}>
                              <span style={{ font: "600 13px/1 Inter", color: "#fff" }}>Sarah Mitchell</span>
                              <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>London, UK · via WhatsApp</span>
                            </div>
                          </div>
                          <div style={{ alignSelf: "flex-start", maxWidth: "260px", padding: "12px 14px", borderRadius: "14px 14px 14px 4px", background: "rgba(255,255,255,.07)", font: "400 13px/1.45 Inter", color: "#DDE6F7" }}>
                            Hi! We're two adults looking at a 7-day Sri Lanka tour in March. Culture, a safari and the Ella train. What would it cost?
                          </div>
                          <div style={{ alignSelf: "flex-end", maxWidth: "290px", padding: "1px", borderRadius: "14px 14px 4px 14px", background: "linear-gradient(135deg,#1A56DB,#12E2F0)" }}>
                            <div style={{ padding: "12px 14px", borderRadius: "13px 13px 3px 13px", background: "#0B1B4A", font: "400 13px/1.45 Inter", color: "#fff" }}>
                              Hi Sarah! Here's a 7-day Grand Tour with Sigiriya, Kandy, the Ella train and a Yala safari. Your itinerary and quote are attached.
                            </div>
                          </div>
                          <div className="row" style={{ alignSelf: "flex-end", gap: "6px", alignItems: "center" }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#12E2F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                              <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                            </svg>
                            <span style={{ font: "500 11px/1 Inter", color: "#12E2F0" }}>
                              AI auto-reply · sent in 4 sec · in English
                            </span>
                          </div>
                          <div style={{ alignSelf: "flex-end", width: "250px", padding: "12px", borderRadius: "12px", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)" }} className="row">
                            <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                              <div style={{ width: "34px", height: "40px", borderRadius: "6px", background: "#FF6B4A", font: "700 9px/40px Inter", color: "#fff", textAlign: "center" }}>
                                PDF
                              </div>
                              <div className="col" style={{ gap: "4px" }}>
                                <span style={{ font: "600 12px/1 Inter", color: "#fff" }}>Grand-Tour-Sarah.pdf</span>
                                <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Itinerary + quote · 7 days</span>
                              </div>
                            </div>
                          </div>
                          <div style={{ marginTop: "auto", height: "44px", borderRadius: "12px", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 8px 0 14px" }}>
                            <span style={{ font: "400 12px/1 Inter", color: "#6F82A8" }}>Reply or let AI handle it…</span>
                            <span style={{ width: "30px", height: "30px", borderRadius: "9px", background: "#1A56DB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                              </svg>
                            </span>
                          </div>
                        </div>
                        <div className="col" style={{ width: "300px", flex: "none", padding: "18px 18px", gap: "8px" }}>
                          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ font: "600 14px/1 Sora", color: "#fff" }}>Itinerary builder</span>
                            <span style={{ font: "500 11px/1 Inter", color: "#12E2F0" }}>Drag to reorder</span>
                          </div>
                          <div className="col">
                            <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                              <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                                1
                              </span>
                              <div className="col" style={{ gap: "4px" }}>
                                <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Arrive Colombo · Negombo beach</span>
                                <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Transfer + hotel</span>
                              </div>
                            </div>
                            <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                              <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                                2
                              </span>
                              <div className="col" style={{ gap: "4px" }}>
                                <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Sigiriya & Dambulla</span>
                                <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Rock fortress, cave temple</span>
                              </div>
                            </div>
                            <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                              <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                                3
                              </span>
                              <div className="col" style={{ gap: "4px" }}>
                                <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Kandy</span>
                                <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>
                                  Temple of the Tooth, dance show
                                </span>
                              </div>
                            </div>
                            <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                              <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                                4
                              </span>
                              <div className="col" style={{ gap: "4px" }}>
                                <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Nuwara Eliya → Ella</span>
                                <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Scenic train ride</span>
                              </div>
                            </div>
                            <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                              <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                                5
                              </span>
                              <div className="col" style={{ gap: "4px" }}>
                                <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Yala National Park</span>
                                <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Jeep safari</span>
                              </div>
                            </div>
                            <div className="row" style={{ gap: "12px", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                              <span style={{ width: "30px", height: "30px", flex: "none", borderRadius: "9px", background: "rgba(18,226,240,.12)", border: "1px solid rgba(18,226,240,.3)", font: "700 11px/30px Sora", color: "#12E2F0", textAlign: "center" }}>
                                6–7
                              </span>
                              <div className="col" style={{ gap: "4px" }}>
                                <span style={{ font: "600 13px/1.2 Inter", color: "#fff" }}>Galle & Mirissa</span>
                                <span style={{ font: "400 11px/1 Inter", color: "#6F82A8" }}>Fort walk, whale watching</span>
                              </div>
                            </div>
                          </div>
                          <div className="row" style={{ gap: "8px", marginTop: "6px" }}>
                            <div className="col" style={{ flex: "1", padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.05)" }}>
                              <span style={{ font: "500 10px/1 Inter", color: "#6F82A8" }}>New</span>
                              <span style={{ font: "700 18px/1.3 Sora", color: "#fff" }}>24</span>
                            </div>
                            <div className="col" style={{ flex: "1", padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,.05)" }}>
                              <span style={{ font: "500 10px/1 Inter", color: "#6F82A8" }}>Quoted</span>
                              <span style={{ font: "700 18px/1.3 Sora", color: "#fff" }}>12</span>
                            </div>
                            <div className="col" style={{ flex: "1", padding: "10px", borderRadius: "10px", background: "rgba(18,226,240,.10)" }}>
                              <span style={{ font: "500 10px/1 Inter", color: "#12E2F0" }}>Confirmed</span>
                              <span style={{ font: "700 18px/1.3 Sora", color: "#fff" }}>8</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bento island" style={{ marginTop: "28px" }}>
          <div className="cell c4 spot" data-r="">
            <div className="ico sm">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-6l-2 3h-4l-2-3H2" />
                <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
              </svg>
            </div>
            <h3 className="h3">Every inquiry, one inbox.</h3>
            <p className="small" style={{ maxWidth: "460px" }}>
              WhatsApp, email, web chat, Facebook and Instagram land in one shared inbox your whole team can work from.
            </p>
            <div className="row" style={{ gap: "10px", flexWrap: "wrap", marginTop: "auto" }}>
              <span className="chip" style={{ height: "36px" }}>
                <i className="dot" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#25D366" }} />
                WhatsApp
              </span>
              <span className="chip" style={{ height: "36px" }}>
                <i className="dot" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#3D7BFF" }} />
                Email
              </span>
              <span className="chip" style={{ height: "36px" }}>
                <i className="dot" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#12E2F0" }} />
                Web chat
              </span>
              <span className="chip" style={{ height: "36px" }}>
                <i className="dot" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#1877F2" }} />
                Facebook
              </span>
              <span className="chip" style={{ height: "36px" }}>
                <i className="dot" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E1306C" }} />
                Instagram
              </span>
            </div>
          </div>
          <div className="cell c2 spot" data-r="" data-d=".1" style={{ background: "linear-gradient(160deg,#0E3AA8,#0A1E5C 60%,#071233)" }}>
            <div className="ico sm cy">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
              </svg>
            </div>
            <h3 className="h3">AI replies in seconds.</h3>
            <p className="small">Answers guests 24/7 and drafts the quote for you.</p>
            <div className="d grad" style={{ fontSize: "72px", marginTop: "auto", letterSpacing: "-.05em" }}>4 sec</div>
          </div>
          <div className="cell c2 spot" data-r="">
            <div className="ico sm">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="19" r="3" />
                <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                <circle cx="18" cy="5" r="3" />
              </svg>
            </div>
            <h3 className="h4">Itinerary builder</h3>
            <div className="col">
              <div className="row" style={{ gap: "10px", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "8px", background: "rgba(18,226,240,.12)", color: "#12E2F0", font: "700 11px/26px Sora", textAlign: "center" }}>
                  1
                </span>
                <span style={{ fontSize: "14px" }}>Colombo · Negombo</span>
              </div>
              <div className="row" style={{ gap: "10px", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "8px", background: "rgba(18,226,240,.12)", color: "#12E2F0", font: "700 11px/26px Sora", textAlign: "center" }}>
                  2
                </span>
                <span style={{ fontSize: "14px" }}>Sigiriya & Dambulla</span>
              </div>
              <div className="row" style={{ gap: "10px", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "8px", background: "rgba(18,226,240,.12)", color: "#12E2F0", font: "700 11px/26px Sora", textAlign: "center" }}>
                  3
                </span>
                <span style={{ fontSize: "14px" }}>Kandy</span>
              </div>
              <div className="row" style={{ gap: "10px", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "8px", background: "rgba(18,226,240,.12)", color: "#12E2F0", font: "700 11px/26px Sora", textAlign: "center" }}>
                  4
                </span>
                <span style={{ fontSize: "14px" }}>Ella train</span>
              </div>
            </div>
          </div>
          <div className="cell c2 spot" data-r="" data-d=".08">
            <div className="ico sm co">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M8 7v7M12 7v4M16 7v9" />
              </svg>
            </div>
            <h3 className="h4">Quotes & bookings</h3>
            <p className="small">One pipeline from first message to five-star review.</p>
            <div className="row" style={{ gap: "8px", marginTop: "auto" }}>
              <div className="col" style={{ gap: "6px", flex: "1", padding: "12px", borderRadius: "14px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}>
                <span className="small" style={{ fontSize: "12px" }}>New</span>
                <span className="d" style={{ fontSize: "26px" }}>24</span>
              </div>
              <div className="col" style={{ gap: "6px", flex: "1", padding: "12px", borderRadius: "14px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}>
                <span className="small" style={{ fontSize: "12px" }}>Quoted</span>
                <span className="d" style={{ fontSize: "26px" }}>12</span>
              </div>
              <div className="col" style={{ gap: "6px", flex: "1", padding: "12px", borderRadius: "14px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}>
                <span className="small" style={{ fontSize: "12px" }}>Confirmed</span>
                <span className="d" style={{ fontSize: "26px" }}>8</span>
              </div>
            </div>
          </div>
          <div className="cell c2 spot" data-r="" data-d=".16">
            <div className="ico sm">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
                <circle cx="7" cy="18" r="2" />
                <path d="M9 18h5" />
                <circle cx="16" cy="18" r="2" />
              </svg>
            </div>
            <h3 className="h4">Operations</h3>
            <div className="col">
              <div className="row" style={{ justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ fontSize: "14px" }}>Driver · Kasun</span>
                <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#12E2F0" }}>Confirmed</span>
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ fontSize: "14px" }}>Hotel · Kandy</span>
                <span className="chip" style={{ height: "26px", fontSize: "12px", color: "#12E2F0" }}>Confirmed</span>
              </div>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <span style={{ fontSize: "14px" }}>Guide · Yala</span>
                <span className="chip" style={{ height: "26px", fontSize: "12px" }}>Pending</span>
              </div>
            </div>
          </div>
          <div className="cell c6 spot" data-r="" style={{ minHeight: "auto" }}>
            <div className="split2" style={{ gap: "40px" }}>
              <div className="col" style={{ gap: "14px" }}>
                <div className="ico sm cy">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <h3 className="h3">Speaks your guests’ language.</h3>
                <p className="small" style={{ maxWidth: "480px" }}>
                  Travellers write from every corner of the world. Tourism OS can reply in their language, so no inquiry waits for a translator.
                </p>
                <div className="row" style={{ gap: "8px", flexWrap: "wrap" }}>
                  <span className="chip">English</span>
                  <span className="chip">Deutsch</span>
                  <span className="chip">Français</span>
                  <span className="chip">Italiano</span>
                  <span className="chip">Español</span>
                  <span className="chip">中文</span>
                  <span className="chip">日本語</span>
                  <span className="chip">العربية</span>
                  <span className="chip">Русский</span>
                  <span className="chip">हिन्दी</span>
                </div>
              </div>
              <div className="col" style={{ gap: "12px" }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <span className="h4">Insights</span>
                </div>
                <div className="row" style={{ gap: "10px", alignItems: "flex-end", height: "200px" }}>
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "34%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.25))" }} />
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "42%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.25))" }} />
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "38%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.25))" }} />
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "55%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.25))" }} />
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "49%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.25))" }} />
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "62%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.25))" }} />
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "58%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.25))" }} />
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "71%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.25))" }} />
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "66%", background: "linear-gradient(180deg,#3D7BFF,rgba(26,86,219,.25))" }} />
                  <i style={{ flex: "1", borderRadius: "8px 8px 3px 3px", height: "88%", background: "linear-gradient(180deg,#12E2F0,rgba(26,86,219,.25))" }} />
                </div>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <span className="small">Inquiries answered per week</span>
                  <span className="small" style={{ color: "#12E2F0" }}>+31%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GlobalReach() {
  return (
    <section className="dark sect" style={{ overflow: "clip" }}>
      <div className="gridbg" />
      <div className="wrap" data-globe-scope="">
        <div className="col" style={{ gap: "22px", maxWidth: "900px" }}>
          <span className="eyebrow" data-r="">Global reach</span>
          <Split as="h2" className="h2">One team in Sri Lanka.<br />Travel brands across the world.</Split>
          <p className="lead" data-r="" data-d=".15">
            Clients in four countries on three continents, with one team that answers fast in every time zone.
          </p>
        </div>
        <div className="row" data-r="" data-d=".25" style={{ gap: "10px", flexWrap: "wrap", marginTop: "26px", alignItems: "center" }}>
          <span className="small" style={{ letterSpacing: ".1em", textTransform: "uppercase", fontWeight: "600", marginRight: "6px" }}>
            Every country you work with
          </span>
          <button className="fly-pill" data-fly="" data-lat="6.93" data-lon="79.85" data-key="lk" type="button">
            <span className="flag"><img src={asset("flag-lk.png")} alt="" /></span>Sri Lanka
          </button>
          <button className="fly-pill" data-fly="" data-lat="51.5" data-lon="-0.12" data-key="uk" type="button">
            <span className="flag"><img src={asset("flag-gb.png")} alt="" /></span>United Kingdom
          </button>
          <button className="fly-pill" data-fly="" data-lat="-33.87" data-lon="151.2" data-key="au" type="button">
            <span className="flag"><img src={asset("flag-au.png")} alt="" /></span>Australia
          </button>
          <button className="fly-pill" data-fly="" data-lat="-36.85" data-lon="174.76" data-key="nz" type="button">
            <span className="flag"><img src={asset("flag-nz.png")} alt="" /></span>New Zealand
          </button>
        </div>
        <div className="story globe" data-story="" style={{ marginTop: "40px" }}>
          <div className="steps">
            <div data-lat="6.93" data-lon="79.85" data-key="lk">
              <span className="eyebrow">Home base</span>
              <h3 className="h2" style={{ fontSize: "clamp(34px,4vw,60px)" }}>Sri Lanka</h3>
              <p className="lead" style={{ maxWidth: "460px" }}>
                Our designers, engineers, AI and marketing team work from Nugegoda, close to the island’s tourism industry.
              </p>
              <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                <span className="chip">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  {" Local time "}
                  <b data-tz="Asia/Colombo" style={{ fontWeight: "600" }}>11:13</b>
                </span>
              </div>
            </div>
            <div data-lat="51.5" data-lon="-0.12" data-key="uk">
              <span className="eyebrow">Clients in the UK</span>
              <h3 className="h2" style={{ fontSize: "clamp(34px,4vw,60px)" }}>United Kingdom</h3>
              <p className="lead" style={{ maxWidth: "460px" }}>
                Websites and systems for UK businesses, built and supported by our team in Sri Lanka.
              </p>
              <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                <span className="chip">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  {" Local time "}
                  <b data-tz="Europe/London" style={{ fontWeight: "600" }}>05:43</b>
                </span>
              </div>
            </div>
            <div data-lat="-33.87" data-lon="151.2" data-key="au">
              <span className="eyebrow">Clients in Australia</span>
              <h3 className="h2" style={{ fontSize: "clamp(34px,4vw,60px)" }}>Australia</h3>
              <p className="lead" style={{ maxWidth: "460px" }}>
                Digital products for Australian businesses, delivered remotely end to end.
              </p>
              <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                <span className="chip">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  {" Local time "}
                  <b data-tz="Australia/Sydney" style={{ fontWeight: "600" }}>16:43</b>
                </span>
              </div>
            </div>
            <div data-lat="-36.85" data-lon="174.76" data-key="nz">
              <span className="eyebrow">Clients in New Zealand</span>
              <h3 className="h2" style={{ fontSize: "clamp(34px,4vw,60px)" }}>New Zealand</h3>
              <p className="lead" style={{ maxWidth: "460px" }}>
                Including FixNow, a property maintenance platform for New Zealand.
              </p>
              <div className="row" style={{ gap: "10px", alignItems: "center" }}>
                <span className="chip">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  {" Local time "}
                  <b data-tz="Pacific/Auckland" style={{ fontWeight: "600" }}>18:43</b>
                </span>
              </div>
            </div>
            <div data-lat="10" data-lon="60" data-key="">
              <span className="eyebrow">And growing</span>
              <h3 className="h2" style={{ fontSize: "clamp(34px,4vw,60px)" }}>More countries, more travel brands.</h3>
              <p className="lead" style={{ maxWidth: "460px" }}>
                Every new market gets a pin on this globe and a line back home to Sri Lanka.
              </p>
            </div>
          </div>
          <div className="pin">
            <div className="globe-wrap" style={{ maxWidth: "none" }}>
              <GlobeLazy config={{ lat: 10, lon: 80, spin: 0.05, labels: "all", focus: "lk" }} label="Rotating globe showing Trex Labs in Sri Lanka connected to clients in the United Kingdom, Australia and New Zealand. Drag to turn it." />
            </div>
          </div>
        </div>
        <div className="stats" style={{ marginTop: "60px" }}>
          <div className="stat">
            <div className="n grad"><span data-count="4" data-suf="+">4+</span></div>
            <p className="small">countries served</p>
          </div>
          <div className="stat">
            <div className="n grad"><span data-count="3">3</span></div>
            <p className="small">continents</p>
          </div>
          <div className="stat">
            <div className="n grad"><span data-count="8" data-suf="+">8+</span></div>
            <p className="small">years in travel tech</p>
          </div>
          <div className="stat">
            <div className="n grad"><span data-count="300" data-suf="+">300+</span></div>
            <p className="small">happy clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MoreSolutions() {
  return (
    <section className="mist sect">
      <div className="wrap">
        <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end", gap: "30px", flexWrap: "wrap" }}>
          <div className="col" style={{ gap: "22px", maxWidth: "860px" }}>
            <span className="eyebrow" data-r="">More solutions</span>
            <Split as="h2" className="h2">Everything else a travel brand needs to grow.</Split>
          </div>
          <Link to="/solutions" className="btn g" data-r="">
            {"All solutions "}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="bento" style={{ marginTop: "56px" }}>
          <Link to="/solutions" className="cell c4 spot" data-r="" data-tilt="3">
            <span className="tag">Web</span>
            <h3 className="h3">Websites & booking engines</h3>
            <p className="small" style={{ maxWidth: "440px" }}>
              Tour, hotel and transfer sites with instant pricing, multi-language pages and one-tap WhatsApp booking.
            </p>
            <div className="dev-pair">
              <div className="dev-stage">
                <img src={asset("cut/proj-02-fast-track-travels.webp")} alt="Fast Track Travels website on laptop and phone" loading="lazy" width={638} height={494} />
              </div>
              <div className="dev-stage">
                <img src={asset("cut/proj-01-ceylon-loop.webp")} alt="Ceylon Loop website on laptop and phone" loading="lazy" width={635} height={505} />
              </div>
            </div>
          </Link>
          <Link to="/solutions" className="cell c2 spot" data-r="" data-d=".1" data-tilt="4">
            <span className="tag">Mobile</span>
            <h3 className="h3">Mobile apps</h3>
            <p className="small">Flutter and React Native apps for guests, drivers and staff.</p>
            <div className="dev-stage" style={{ marginTop: "auto" }}>
              <img src={asset("cut/proj-07-salon-manali-app.webp")} alt="Salon Manali app" loading="lazy" width={643} height={523} />
            </div>
          </Link>
          <Link to="/solutions" className="cell c2 spot" data-r="" data-tilt="4">
            <div className="ico">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 2 10 5-10 5L2 7z" />
                <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="tag" style={{ marginTop: "12px" }}>Systems</span>
            <h3 className="h3">Business systems</h3>
            <p className="small">ERP, CRM, booking systems, POS and dashboards built around how travel teams really work.</p>
            <div className="row" style={{ gap: "8px", flexWrap: "wrap", marginTop: "auto" }}>
              <span className="chip">ERP & CRM</span>
              <span className="chip">Booking</span>
              <span className="chip">Dashboards</span>
            </div>
          </Link>
          <Link to="/solutions#marketing" className="cell c4 spot" data-r="" data-d=".1" data-tilt="3">
            <span className="tag" style={{ color: "#FF6B4A" }}>Marketing</span>
            <h3 className="h3">Digital marketing for travel</h3>
            <p className="small" style={{ maxWidth: "460px" }}>
              Tour package posters, day-tour promos, safari and transfer offers, and brand stories that stop the scroll.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "10px", marginTop: "auto" }}>
              <img src={asset("social-01.webp")} alt="" loading="lazy" style={{ borderRadius: "14px", aspectRatio: "1", objectFit: "cover" }} />
              <img src={asset("social-03.webp")} alt="" loading="lazy" style={{ borderRadius: "14px", aspectRatio: "1", objectFit: "cover" }} />
              <img src={asset("social-05.webp")} alt="" loading="lazy" style={{ borderRadius: "14px", aspectRatio: "1", objectFit: "cover" }} />
              <img src={asset("social-07.webp")} alt="" loading="lazy" style={{ borderRadius: "14px", aspectRatio: "1", objectFit: "cover" }} />
              <img src={asset("social-09.webp")} alt="" loading="lazy" style={{ borderRadius: "14px", aspectRatio: "1", objectFit: "cover" }} />
              <img src={asset("social-11.webp")} alt="" loading="lazy" style={{ borderRadius: "14px", aspectRatio: "1", objectFit: "cover" }} />
            </div>
          </Link>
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
        <div className="col" style={{ gap: "22px", maxWidth: "min(620px,100%)", pointerEvents: "auto" }}>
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

function SelectedWork() {
  return (
    <section className="dark sect" style={{ paddingBottom: "110px" }}>
      <div className="wrap row" style={{ justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
        <div className="col" style={{ gap: "22px", maxWidth: "860px" }}>
          <span className="eyebrow" data-r="">Selected work</span>
          <Split as="h2" className="h2">Travel brands we’ve put online.</Split>
        </div>
        <div className="row" style={{ gap: "10px" }} data-r="">
          <button className="btn g sm" data-scroll-btn="-1" data-target="#rail" aria-label="Previous projects" style={{ width: "48px", padding: "0", height: "48px", transform: "scaleX(-1)" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button className="btn g sm" data-scroll-btn="1" data-target="#rail" aria-label="Next projects" style={{ width: "48px", padding: "0", height: "48px" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <Link to="/work" className="btn p sm" style={{ height: "48px" }}>All projects</Link>
        </div>
      </div>
      <div className="hscroll" id="rail" data-drag="" data-autoscroll="" style={{ marginTop: "56px", paddingLeft: "max(var(--pad),calc((100vw - var(--max))/2 + var(--pad)))" }} data-r="">
        <a href="http://ceylonloop.lk/" target="_blank" rel="noopener noreferrer" className="proj col" style={{ gap: "16px" }} data-tilt="5">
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
        <Link to="/work" className="proj col" style={{ gap: "16px" }} data-tilt="5">
          <div className="shot">
            <img src={asset("cut/proj-07-salon-manali-app.webp")} alt="Salon Manali App website shown on laptop and phone" loading="lazy" draggable="false" />
          </div>
          <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
            <div className="col" style={{ gap: "8px" }}>
              <span className="tag">Mobile app</span>
              <h3 className="h3" style={{ fontSize: "26px" }}>Salon Manali App</h3>
              <p className="small">Customization app with 3D previews.</p>
            </div>
            <span className="ico sm go" style={{ boxShadow: "none" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </Link>
        <div style={{ width: "1px" }} />
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Manifesto />
      <Results tone="mist" />
      <TourismPromo tone="dark" />
      <GuestJourney />
      <TourismOsShowcase />
      <Platforms tone="light" />
      <GlobalReach />
      <MoreSolutions />
      <AiSalon tone="dark" />
      <MarketingWall />
      <SelectedWork />
      <ClientBase tone="light" />
      <Technology tone="dark" />
      <Testimonials tone="light" />
      <VideoReviews tone="light" />
      <FaqSection tone="dark" />
      <CtaSection />
    </>
  );
}
