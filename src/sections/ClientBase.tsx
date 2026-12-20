import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Split } from "../components/Split";
import { Arrow } from "../components/Icon";
import { asset, srcSet } from "../lib/asset";
import { CLIENTS } from "../data/clients";
import type { Tone } from "../lib/types";

type Industry = {
  t: string;
  d: string;
  built: string;
  ico: string;
  tone: "" | "cy" | "co";
  img?: { src: string; kind: "device" | "poster" };
  clients: string[];
};

/** Industries we serve, in the order they're shown. Client names link to their logo when we have one. */
const INDUSTRIES: Industry[] = [
  {
    t: "Travel and tours",
    d: "Tour operators, DMCs, transfer and cab services that sell Sri Lanka to travellers from around the world.",
    built: "Booking websites, WhatsApp booking flows, tour packages, social campaigns and Tourism OS.",
    ico: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
    tone: "",
    img: { src: "cut/proj-01-ceylon-loop.webp", kind: "device" },
    clients: ["Leisure in Lanka Tours", "Ceylon Loop", "Fast Track Travels & Tours", "Roll Trips Tours", "HeyDay Tours", "Ceylora Travels", "Ceylonian Travels", "Elephant Leo Travels", "Alcora Holidays", "Visiting Lanka", "Ceylonvo Cab Service & Tours"],
  },
  {
    t: "Wellness and beauty",
    d: "Ayurveda centres, spas and salons where trust and easy booking decide the visit.",
    built: "Calm treatment websites, booking apps and real-time 3D style previews.",
    ico: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10ZM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",
    tone: "cy",
    img: { src: "cut/proj-04-seth-arana-ayurveda.webp", kind: "device" },
    clients: ["Ayurveda Seth Arana", "Salon Manali"],
  },
  {
    t: "Property and services",
    d: "Maintenance, land and home businesses that need requests to arrive fast and organised.",
    built: "Request forms, WhatsApp hand-offs and service websites, from Sri Lanka to New Zealand.",
    ico: "M3 21V7l9-4 9 4v14M9 21v-6h6v6",
    tone: "co",
    img: { src: "cut/proj-06-fixnow.webp", kind: "device" },
    clients: ["FixNow (New Zealand)", "Oracle Homes", "Akram Lands"],
  },
  {
    t: "Automotive and mobile",
    d: "Vehicle importers, dealers and mobile shops selling in a busy, price-driven market.",
    built: "Promotions, social campaigns and lead capture that turn scrolling into enquiries.",
    ico: "M19 17h2v-4l-2-5H5L3 13v4h2M7.5 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16.5 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9.5 17.5h5",
    tone: "",
    img: { src: "social-03.webp", kind: "poster" },
    clients: ["RedDot Auto Lanka", "Imandi Motors", "Red Mobile", "One-Tech Mobile"],
  },
  {
    t: "Events and community",
    d: "Event teams and foundations that need to inform, register and rally people quickly.",
    built: "Event pages, registrations and campaigns that reach the right audience.",
    ico: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    tone: "cy",
    clients: ["Dreamcraft Events", "AIDED Foundation"],
  },
  {
    t: "Retail, sport and produce",
    d: "Shops, sports venues and Ceylon produce brands growing beyond their walk-in customers.",
    built: "Online booking for courts, product catalogues and brand identities.",
    ico: "M8 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM19 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6",
    tone: "co",
    img: { src: "cut/proj-05-cricket-hub.webp", kind: "device" },
    clients: ["Cricksal Arena", "Sukie Ceylon", "redapple", "Cricket Hub", "SL Agro Tech"],
  },
];

const logoFor = (name: string) => {
  const key = name.toLowerCase().replace(/\s*\(.*\)/, "").replace(/&/g, "").split(" ").slice(0, 2).join(" ");
  return CLIENTS.find((c) => c.name.toLowerCase().replace(/&/g, "").startsWith(key))?.logo;
};

const MARKETS = [
  { flag: "flag-lk.png", name: "Sri Lanka", note: "Head office · most clients" },
  { flag: "flag-gb.png", name: "United Kingdom", note: "Clients" },
  { flag: "flag-au.png", name: "Australia", note: "Clients" },
  { flag: "flag-nz.png", name: "New Zealand", note: "Clients, including FixNow" },
];

const STEP = 6000;

/**
 * "Industries we serve": a list of industries on the left; the chosen one opens a panel with what we built
 * and who we built it for. It moves on by itself while on screen and pauses while the visitor hovers or picks one.
 */
export function ClientBase({ tone }: { tone: Tone }) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // Phones change it by tap only, so the page never jumps while someone is reading.
    if (!visible || paused || !matchMedia("(pointer:fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setCur((c) => (c + 1) % INDUSTRIES.length), STEP);
    return () => clearTimeout(t);
  }, [cur, visible, paused]);

  // Keep the chosen tab in view in the swipeable row on phones (sideways only, never the page).
  useEffect(() => {
    const list = box.current?.querySelector<HTMLElement>(".iw-list");
    const btn = list?.children[cur] as HTMLElement | undefined;
    if (list && btn && list.scrollWidth > list.clientWidth) list.scrollTo({ left: btn.offsetLeft - 20, behavior: "smooth" });
  }, [cur]);

  const ind = INDUSTRIES[cur];
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(matchMedia("(pointer:fine)").matches), []);
  const running = visible && !paused && fine;

  return (
    <section className={`${tone} sect`} id="clients">
      <div className="wrap">
        <div className="col" style={{ gap: "22px", maxWidth: "720px" }}>
          <span className="eyebrow" data-r="">Industries we serve</span>
          <Split as="h2" className="h2">Clients across industries, with travel at the heart.</Split>
          <p className="lead" data-r="" data-d=".15">
            From family tour companies to wellness resorts, property services and retail brands, businesses trust us with how they win and serve customers.
          </p>
        </div>

        <div className="iw" ref={box} data-r="" onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)} onPointerLeave={() => setPaused(false)}>
          <div className="iw-list" role="tablist" aria-label="Industries">
            {INDUSTRIES.map((x, i) => (
              <button
                key={x.t}
                type="button"
                role="tab"
                id={`iw-tab-${i}`}
                aria-selected={i === cur}
                aria-controls="iw-panel"
                className={"iw-item" + (i === cur ? " on" : "")}
                onClick={() => {
                  setCur(i);
                  setPaused(true);
                }}
              >
                <span className={"ico sm " + x.tone} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={x.ico} />
                  </svg>
                </span>
                <span className="col iw-txt">
                  <b>{x.t}</b>
                  <span className="iw-d">{x.d}</span>
                </span>
                <span className="iw-bar" aria-hidden="true">
                  <i key={`${cur}-${running}`} className={i === cur && running ? "run" : i === cur ? "full" : ""} style={{ animationDuration: `${STEP}ms` }} />
                </span>
              </button>
            ))}
          </div>

          <div className="iw-panel" id="iw-panel" role="tabpanel" aria-labelledby={`iw-tab-${cur}`}>
            <div className="iw-art" key={`art-${cur}`}>
              <i className="iw-glow" aria-hidden="true" />
              {ind.img ? (
                <img className={"iw-img " + ind.img.kind} src={asset(ind.img.src)} alt={`Example of our work for ${ind.t.toLowerCase()}`} loading="lazy" draggable="false" />
              ) : (
                <span className={"iw-bigico ico " + ind.tone} aria-hidden="true">
                  <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={ind.ico} />
                  </svg>
                </span>
              )}
            </div>
            <div className="iw-body" key={`body-${cur}`}>
              <h3 className="h3">{ind.t}</h3>
              <p className="iw-built">
                <span>What we build</span>
                {ind.built}
              </p>
              <div className="iw-clients">
                {ind.clients.map((c) => {
                  const logo = logoFor(c);
                  return (
                    <span key={c} className="iw-chip">
                      {logo ? <img src={asset(`clients/${logo}`)} srcSet={srcSet(`clients/${logo}`)} sizes="(max-width: 560px) 34vw, 172px" alt="" loading="lazy" /> : <i aria-hidden="true">{c[0]}</i>}
                      {c}
                    </span>
                  );
                })}
              </div>
              <Link to="/work" className="iw-more">
                See our work <Arrow size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="cmk" data-r="">
          {MARKETS.map((m) => (
            <div className="cm" key={m.name}>
              <img className="cm-flag" src={asset(m.flag)} alt="" width={36} height={36} loading="lazy" />
              <div>
                <b>{m.name}</b>
                <span className="small">{m.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
