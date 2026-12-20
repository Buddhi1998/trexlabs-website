import { Link } from "react-router-dom";
import { Split } from "../components/Split";
import { Arrow } from "../components/Icon";
import { asset, srcSet } from "../lib/asset";
import type { Tone } from "../lib/types";

const AI = [
  { img: "ai-staygenie.webp", n: "StayGenie", d: "AI booking & concierge app" },
  { img: "ai-conciergecall.webp", n: "ConciergeCall", d: "AI call agent that takes bookings" },
  { img: "ai-talkforge.webp", n: "TalkForge Studio", d: "Voice agent builder" },
  { img: "ai-askcore.webp", n: "AskCore", d: "Private knowledge assistant" },
];

const AI_POINTS = [
  "Answers 24/7, in any language",
  "Takes bookings and enquiries",
  "Hands over to your team",
  "Web, WhatsApp and phone",
];

const SALON = [
  "Online appointments, 24/7",
  "Service menu and prices",
  "Staff calendars",
  "WhatsApp reminders",
  "Offers and repeat visits",
  "Mobile app for clients",
];

const Check = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/** AI solutions and salon & beauty solutions, side by side, each with its own "Get a quote". */
export function AiSalon({ tone }: { tone: Tone }) {
  return (
    <section className={`${tone} sect`} id="ai-salon">
      <div className="wrap">
        <div className="col" style={{ gap: "22px", maxWidth: "880px" }}>
          <span className="eyebrow" data-r="">AI and salon solutions</span>
          <Split as="h2" className="h2">Beyond travel: AI that sells, and salons that stay booked.</Split>
          <p className="lead" data-r="" data-d=".15" style={{ maxWidth: "700px" }}>
            The same team that powers travel brands builds AI assistants for any business, and booking websites and apps for salons, spas and beauty studios.
          </p>
        </div>
        <div className="as-grid">
          <article className="cell spot as" data-r="">
            <div className="col" style={{ gap: "10px" }}>
              <span className="tag">AI solutions</span>
              <h3 className="h3">AI assistants that answer, book and sell, day and night.</h3>
              <p className="small">
                Chatbots for your website and WhatsApp, AI call agents for hotels and restaurants, and private assistants trained on your own documents.
              </p>
            </div>
            <div className="as-ai">
              {AI.map((a) => (
                <div className="col" style={{ gap: "8px" }} key={a.n}>
                  <img src={asset(a.img)} srcSet={srcSet(a.img)} sizes="(max-width: 560px) 44vw, 150px" alt={a.n} loading="lazy" />
                  <span className="h4" style={{ fontSize: "15px" }}>{a.n}</span>
                  <span className="small" style={{ fontSize: "12.5px", marginTop: "-4px" }}>{a.d}</span>
                </div>
              ))}
            </div>
            <ul className="as-list">
              {AI_POINTS.map((s) => (
                <li key={s}>
                  <Check />
                  {s}
                </li>
              ))}
            </ul>
            <div className="row as-btns">
              <Link to="/contact?service=AI#quote" className="btn p sm">
                Get a quote <Arrow />
              </Link>
              <Link to="/solutions#ai" className="btn g sm">Explore AI</Link>
            </div>
          </article>
          <article className="cell spot as" data-r="" data-d=".1">
            <div className="col" style={{ gap: "10px" }}>
              <span className="tag" style={{ color: "#FF6B4A" }}>Salon solutions</span>
              <h3 className="h3">Salon and spa booking that fills the chair.</h3>
              <p className="small">
                A booking website and app for your salon: clients pick a service, a stylist and a time, and get reminders on WhatsApp. We built Salon Manali’s website and its app with 3D previews.
              </p>
            </div>
            <ul className="as-list">
              {SALON.map((s) => (
                <li key={s}>
                  <Check />
                  {s}
                </li>
              ))}
            </ul>
            <div className="dev-stage">
              <img src={asset("cut/proj-09-salon-manali-site.webp")} alt="Salon Manali booking website on laptop and phone" loading="lazy" width={644} height={537} />
            </div>
            <div className="row as-btns">
              <Link to="/contact?service=Salon%20solution#quote" className="btn p sm">
                Get a quote <Arrow />
              </Link>
              <Link to="/solutions#salon" className="btn g sm">Salon solutions</Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
