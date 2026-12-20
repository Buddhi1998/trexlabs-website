import { Link } from "react-router-dom";
import { asset, srcSet } from "../lib/asset";
import { Split } from "../components/Split";
import { Process } from "../sections/Process";
import { CtaSection } from "../components/CtaSection";
import { Platforms } from "../sections/Platforms";
import { Technology } from "../sections/Technology";
import { SERVICES_PAGES, GUIDES } from "../data/seoPages";


function Intro() {
  return (
    <section className="hero dark" style={{ minHeight: "auto", padding: "170px 0 110px" }}>
      <div className="aurora">
        <i />
        <i />
        <i />
      </div>
      <div className="gridbg" />
      <div className="wrap hero-grid">
        <div className="col" style={{ gap: "26px", position: "relative", zIndex: "2" }}>
          <span className="eyebrow" data-r="">Solutions</span>
          <Split as="h1" className="h1">
            {"Everything a travel business needs, from "}
            <span className="grad">one team.</span>
          </Split>
          <p className="lead" data-r="" data-d=".3" style={{ maxWidth: "640px" }}>
            More inquiries, more bookings, less admin. Websites, apps, business systems, AI, salon solutions and marketing, designed and built in-house by a team with 8+ years in tech.
          </p>
          <div className="row" data-r="" data-d=".4" style={{ gap: "14px", flexWrap: "wrap" }}>
            <Link to="/contact#quote" className="btn p">
              {"Get a free quote "}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/solutions#ai" className="btn g">AI products</Link>
          </div>
        </div>
        <div style={{ position: "relative" }} data-r="scale" data-d=".2">
          <img src={asset("team-3d.webp")} fetchPriority="high" width={560} height={476} alt="3D illustration of the Trex Labs team around a glowing dashboard" style={{ width: "100%", filter: "drop-shadow(0 40px 80px rgba(26,86,219,.45))" }} data-par="-.06" />
        </div>
      </div>
    </section>
  );
}

function Web() {
  return (
    <section className="light sect">
      <div className="wrap split2">
        <div className="col" style={{ gap: "22px" }}>
          <span className="eyebrow" data-r="">Web</span>
          <Split as="h2" className="h2">Websites and booking engines that sell trips.</Split>
          <p className="lead" data-r="" data-d=".2">
            Tour, hotel and transfer websites with instant pricing, multi-language pages and one-tap WhatsApp booking. Also e-commerce, web apps and SaaS.
          </p>
          <div className="row" style={{ gap: "8px", flexWrap: "wrap" }} data-r="" data-d=".3">
            <span className="chip">Business websites</span>
            <span className="chip">E-commerce</span>
            <span className="chip">Web apps & SaaS</span>
            <span className="chip">UI/UX</span>
            <span className="chip">Maintenance</span>
          </div>
        </div>
        <div data-r="right">
<div className="dev-stage lg">
            <img src={asset("cut/proj-03-roll-trips-tours.webp")} loading="lazy" decoding="async" width={636} height={505} alt="Roll Trips Tours website on laptop and phone" data-tilt="4" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Mobile() {
  return (
    <section className="mist sect">
      <div className="wrap split2">
        <div data-r="left">
<div className="dev-stage lg">
            <img src={asset("cut/proj-07-salon-manali-app.webp")} loading="lazy" decoding="async" width={643} height={523} alt="Salon Manali app" data-tilt="4" />
          </div>
        </div>
        <div className="col" style={{ gap: "22px" }}>
          <span className="eyebrow" data-r="">Mobile</span>
          <Split as="h2" className="h2">Apps for guests, drivers and staff.</Split>
          <p className="lead" data-r="" data-d=".2">
            Flutter and React Native apps for iOS and Android: booking apps, guide and driver apps, and 3D product previews.
          </p>
          <div className="row" style={{ gap: "8px", flexWrap: "wrap" }} data-r="" data-d=".3">
            <span className="chip">iOS & Android</span>
            <span className="chip">Flutter</span>
            <span className="chip">React Native</span>
            <span className="chip">Booking apps</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Salon() {
  return (
    <section className="light sect" id="salon">
      <div className="wrap split2">
        <div className="col" style={{ gap: "22px" }}>
          <span className="eyebrow" data-r="">Salon & beauty</span>
          <Split as="h2" className="h2">Salon and spa booking that fills the chair.</Split>
          <p className="lead" data-r="" data-d=".2">
            Booking websites and apps for salons, spas and beauty studios. Clients choose a service, a stylist and a time in a few taps, get reminders on WhatsApp and come back for more.
          </p>
          <ul className="as-list" data-r="" data-d=".25">
            {["Online appointments, 24/7", "Service menu and prices", "Staff calendars", "WhatsApp reminders", "Offers and repeat visits", "Mobile app for clients"].map((t) => (
              <li key={t}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                {t}
              </li>
            ))}
          </ul>
          <div className="row" style={{ gap: "12px", flexWrap: "wrap" }} data-r="" data-d=".3">
            <Link to="/contact?service=Salon%20solution#quote" className="btn p">
              {"Get a salon quote "}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
            <Link to="/work" className="btn g">See Salon Manali</Link>
          </div>
        </div>
        <div data-r="right">
<div className="dev-stage lg">
            <img src={asset("cut/proj-09-salon-manali-site.webp")} loading="lazy" decoding="async" width={644} height={537} alt="Salon Manali website on laptop and phone" data-tilt="4" />
          </div>
        </div>
      </div>
    </section>
  );
}

function BusinessSystems() {
  return (
    <section className="mist sect">
      <div className="wrap split2">
        <div className="col" style={{ gap: "22px" }}>
          <span className="eyebrow" data-r="">Business systems</span>
          <Split as="h2" className="h2">Software built around how your team works.</Split>
          <p className="lead" data-r="" data-d=".2">
            Custom software, ERP, CRM, booking systems, inventory and POS, dashboards and API integrations, on Azure, AWS or Google Cloud.
          </p>
          <div className="row" style={{ gap: "8px", flexWrap: "wrap" }} data-r="" data-d=".3">
            <span className="chip">ERP & CRM</span>
            <span className="chip">Booking systems</span>
            <span className="chip">Inventory & POS</span>
            <span className="chip">Dashboards</span>
            <span className="chip">Integrations</span>
          </div>
        </div>
        <div data-r="right">
<div className="dev-stage lg">
            <img src={asset("cut/proj-05-cricket-hub.webp")} loading="lazy" decoding="async" width={636} height={494} alt="Cricket Hub booking system" data-tilt="4" />
          </div>
        </div>
      </div>
    </section>
  );
}

const GROWTH = [
  { t: "Growth plan", d: "Which markets, channels and seasons to target, with clear monthly goals for inquiries and bookings." },
  { t: "Packages and pricing", d: "Tours and stays shaped and priced for the travellers you want, with seasonal offers." },
  { t: "Sales pipeline", d: "Every lead from web, WhatsApp and social tracked from first message to confirmed booking." },
  { t: "Follow-up and partners", d: "Quote follow-ups, repeat guests, and B2B partnerships with agents abroad." },
];

/** Growth strategy and sales execution: a short, quiet section. */
function GrowthSales() {
  return (
    <section className="mist sect" id="growth">
      <div className="wrap split2" style={{ alignItems: "start", gap: "48px" }}>
        <div className="col" style={{ gap: "22px", maxWidth: "520px" }}>
          <span className="eyebrow" data-r="">Growth & sales</span>
          <Split as="h2" className="h3">Growth strategy and sales execution.</Split>
          <p className="lead" data-r="" data-d=".15">
            A website brings the visitors. We also help you turn them into a steady flow of bookings: the plan, the packages, and the day-to-day sales work.
          </p>
          <div data-r="" data-d=".2">
            <Link to="/contact?service=Growth%20%26%20sales#quote" className="btn g">
              {"Talk about growth "}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
        <ol className="gs-list">
          {GROWTH.map((g, i) => (
            <li key={g.t} data-r="" data-d={(i * 0.06).toFixed(2)}>
              <span className="gs-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="col" style={{ gap: "4px" }}>
                <h3 className="h4">{g.t}</h3>
                <p className="small">{g.d}</p>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function DigitalMarketing() {
  return (
    <section className="light sect" id="marketing">
      <div className="wrap split2">
        <div data-r="left">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "14px" }} data-tilt="3">
            <img src={asset("social-02.webp")} srcSet={srcSet("social-02.webp")} sizes="(max-width: 560px) 30vw, 176px" alt="" loading="lazy" style={{ borderRadius: "16px", aspectRatio: "1", objectFit: "cover", boxShadow: "0 20px 40px rgba(10,20,48,.15)" }} />
            <img src={asset("social-04.webp")} srcSet={srcSet("social-04.webp")} sizes="(max-width: 560px) 30vw, 176px" alt="" loading="lazy" style={{ borderRadius: "16px", aspectRatio: "1", objectFit: "cover", boxShadow: "0 20px 40px rgba(10,20,48,.15)" }} />
            <img src={asset("social-06.webp")} srcSet={srcSet("social-06.webp")} sizes="(max-width: 560px) 30vw, 176px" alt="" loading="lazy" style={{ borderRadius: "16px", aspectRatio: "1", objectFit: "cover", boxShadow: "0 20px 40px rgba(10,20,48,.15)" }} />
            <img src={asset("social-08.webp")} srcSet={srcSet("social-08.webp")} sizes="(max-width: 560px) 30vw, 176px" alt="" loading="lazy" style={{ borderRadius: "16px", aspectRatio: "1", objectFit: "cover", boxShadow: "0 20px 40px rgba(10,20,48,.15)" }} />
            <img src={asset("social-10.webp")} srcSet={srcSet("social-10.webp")} sizes="(max-width: 560px) 30vw, 176px" alt="" loading="lazy" style={{ borderRadius: "16px", aspectRatio: "1", objectFit: "cover", boxShadow: "0 20px 40px rgba(10,20,48,.15)" }} />
            <img src={asset("social-12.webp")} srcSet={srcSet("social-12.webp")} sizes="(max-width: 560px) 30vw, 176px" alt="" loading="lazy" style={{ borderRadius: "16px", aspectRatio: "1", objectFit: "cover", boxShadow: "0 20px 40px rgba(10,20,48,.15)" }} />
          </div>
        </div>
        <div className="col" style={{ gap: "22px" }}>
          <span className="eyebrow" data-r="">Digital marketing</span>
          <Split as="h2" className="h2">Campaigns that fill tours and rooms.</Split>
          <p className="lead" data-r="" data-d=".2">
            Social creatives, tour package posters, day-tour promos, safari and transfer offers, and brand storytelling for travel.
          </p>
          <div className="row" style={{ gap: "8px", flexWrap: "wrap" }} data-r="" data-d=".3">
            <span className="chip">Strategy</span>
            <span className="chip">Design</span>
            <span className="chip">Content</span>
            <span className="chip">Campaigns</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function AiForHospitality() {
  return (
    <section className="dark sect" id="ai">
      <div className="wrap">
        <div className="col" style={{ gap: "22px", maxWidth: "860px" }}>
          <span className="eyebrow" data-r="">AI for hospitality</span>
          <Split as="h2" className="h2">AI that books, answers and sells for you.</Split>
          <p className="lead" data-r="" data-d=".15">Products we’ve built for hotels, restaurants and travel teams, so every inquiry gets an answer and more of them turn into bookings.</p>
          <div className="row" style={{ gap: "12px", flexWrap: "wrap" }} data-r="" data-d=".2">
            <Link to="/contact?service=AI#quote" className="btn p">
              {"Get an AI quote "}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
        <div className="grid4" style={{ marginTop: "56px" }}>
          <div className="dcard spot col" data-tilt="5" style={{ gap: "0" }} data-r="" data-d="0.0">
            <img src={asset("ai-staygenie.webp")} srcSet={srcSet("ai-staygenie.webp")} sizes="(max-width: 560px) 92vw, 290px" alt="StayGenie" loading="lazy" style={{ aspectRatio: "1", objectFit: "cover" }} />
            <div className="col" style={{ padding: "24px", gap: "8px" }}>
              <span className="tag">AI hotel booking & concierge app</span>
              <h3 className="h4">StayGenie</h3>
              <p className="small">Guests find, book and ask questions in one chat.</p>
            </div>
          </div>
          <div className="dcard spot col" data-tilt="5" style={{ gap: "0" }} data-r="" data-d="0.08">
            <img src={asset("ai-conciergecall.webp")} srcSet={srcSet("ai-conciergecall.webp")} sizes="(max-width: 560px) 92vw, 290px" alt="ConciergeCall" loading="lazy" style={{ aspectRatio: "1", objectFit: "cover" }} />
            <div className="col" style={{ padding: "24px", gap: "8px" }}>
              <span className="tag">AI call agent for hotels & restaurants</span>
              <h3 className="h4">ConciergeCall</h3>
              <p className="small">Answers calls, takes bookings and hands off to staff live.</p>
            </div>
          </div>
          <div className="dcard spot col" data-tilt="5" style={{ gap: "0" }} data-r="" data-d="0.16">
            <img src={asset("ai-talkforge.webp")} srcSet={srcSet("ai-talkforge.webp")} sizes="(max-width: 560px) 92vw, 290px" alt="TalkForge Studio" loading="lazy" style={{ aspectRatio: "1", objectFit: "cover" }} />
            <div className="col" style={{ padding: "24px", gap: "8px" }}>
              <span className="tag">Visual AI voice agent builder</span>
              <h3 className="h4">TalkForge Studio</h3>
              <p className="small">Design voice agents without code.</p>
            </div>
          </div>
          <div className="dcard spot col" data-tilt="5" style={{ gap: "0" }} data-r="" data-d="0.24">
            <img src={asset("ai-askcore.webp")} srcSet={srcSet("ai-askcore.webp")} sizes="(max-width: 560px) 92vw, 290px" alt="AskCore" loading="lazy" style={{ aspectRatio: "1", objectFit: "cover" }} />
            <div className="col" style={{ padding: "24px", gap: "8px" }}>
              <span className="tag">Private company knowledge assistant</span>
              <h3 className="h4">AskCore</h3>
              <p className="small">Your team asks, your documents answer.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrexAiSuite() {
  return (
    <section className="dark sect" id="trex-ai" style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="col" style={{ gap: "22px", maxWidth: "860px" }}>
          <span className="eyebrow" data-r="">Trex AI suite</span>
          <Split as="h2" className="h2">Six ways to put AI to work.</Split>
        </div>
        <div className="bento" style={{ marginTop: "56px" }}>
          <div className="cell c2 spot" data-r="" data-d="0.0" style={{ minHeight: "220px" }}>
            <img className="ai-ico" src={asset("icons/trex-assist.svg")} alt="" width={72} height={72} loading="lazy" />
            <h3 className="h3" style={{ marginTop: "8px" }}>TrexAssist</h3>
            <p className="small">Chatbots & assistants</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.08" style={{ minHeight: "220px" }}>
            <img className="ai-ico" src={asset("icons/trex-gen.svg")} alt="" width={72} height={72} loading="lazy" />
            <h3 className="h3" style={{ marginTop: "8px" }}>TrexGen</h3>
            <p className="small">Generative AI & LLM apps</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.16" style={{ minHeight: "220px" }}>
            <img className="ai-ico" src={asset("icons/trex-flow.svg")} alt="" width={72} height={72} loading="lazy" />
            <h3 className="h3" style={{ marginTop: "8px" }}>TrexFlow</h3>
            <p className="small">Process automation</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.0" style={{ minHeight: "220px" }}>
            <img className="ai-ico" src={asset("icons/trex-insight.svg")} alt="" width={72} height={72} loading="lazy" />
            <h3 className="h3" style={{ marginTop: "8px" }}>TrexInsight</h3>
            <p className="small">ML & prediction</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.08" style={{ minHeight: "220px" }}>
            <img className="ai-ico" src={asset("icons/trex-vision.svg")} alt="" width={72} height={72} loading="lazy" />
            <h3 className="h3" style={{ marginTop: "8px" }}>TrexVision</h3>
            <p className="small">Computer vision</p>
          </div>
          <div className="cell c2 spot" data-r="" data-d="0.16" style={{ minHeight: "220px" }}>
            <img className="ai-ico" src={asset("icons/trex-connect.svg")} alt="" width={72} height={72} loading="lazy" />
            <h3 className="h3" style={{ marginTop: "8px" }}>TrexConnect</h3>
            <p className="small">AI integration & consulting</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Links to the detailed page for each service, and to the guides. */
function InDetail() {
  return (
    <section className="light sect" id="in-detail">
      <div className="wrap lp-wrap" style={{ maxWidth: "1100px" }}>
        <span className="eyebrow" data-r="">Each service in detail</span>
        <h2 className="h2" data-r="" data-d=".05" style={{ marginTop: "18px", maxWidth: "18ch" }}>
          Look closer at what you need.
        </h2>
        <div className="lp-links" style={{ marginTop: "36px" }}>
          {SERVICES_PAGES.map((x) => (
            <Link key={x.slug} to={`/services/${x.slug}`} className="lp-link" data-r="">
              <b>{x.label}</b>
              <span>{x.description}</span>
            </Link>
          ))}
        </div>
        <p className="lp-p" data-r="" style={{ marginTop: "28px" }}>
          Planning your next step? Read our guides:{" "}
          {GUIDES.map((g, i) => (
            <span key={g.slug}>
              <Link to={`/guides/${g.slug}`} className="lp-more" style={{ borderBottom: "none", textDecoration: "underline" }}>
                {g.label}
              </Link>
              {i < GUIDES.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <Intro />
      <Web />
      <Mobile />
      <Salon />
      <BusinessSystems />
      <DigitalMarketing />
      <GrowthSales />
      <Platforms tone="dark" />
      <AiForHospitality />
      <TrexAiSuite />
      <Technology tone="light" />
      <Process tone="light" />
      <InDetail />
      <CtaSection />
    </>
  );
}
