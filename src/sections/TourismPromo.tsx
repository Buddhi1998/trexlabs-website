import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";
import { Link } from "react-router-dom";
import { Split } from "../components/Split";
import { Arrow } from "../components/Icon";
import type { Tone } from "../lib/types";

const base = import.meta.env.BASE_URL;

/** Sri Lankan destinations with their coordinates, for the techy ticker under the ad. */
const PLACES: [string, string][] = [
  ["Colombo", "6.93°N 79.86°E"],
  ["Sigiriya", "7.96°N 80.76°E"],
  ["Kandy", "7.29°N 80.63°E"],
  ["Nuwara Eliya", "6.95°N 80.79°E"],
  ["Ella", "6.87°N 81.05°E"],
  ["Yala", "6.37°N 81.52°E"],
  ["Mirissa", "5.95°N 80.46°E"],
  ["Galle", "6.05°N 80.22°E"],
  ["Arugam Bay", "6.84°N 81.84°E"],
  ["Trincomalee", "8.59°N 81.22°E"],
  ["Anuradhapura", "8.31°N 80.40°E"],
];

const POINTS = [
  "Be found when foreign tourists search for Sri Lanka, on Google and in AI answers",
  "Direct bookings, so you keep the commission",
  "WhatsApp inquiries straight to your phone",
  "Fast and mobile-friendly, on every phone",
];

const Icon = ({ d, fill }: { d: string; fill?: boolean }) => (
  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/**
 * The video in a realistic phone, styled like a social reel:
 * a silent 10-second highlight loop plays by itself while on screen (attention), and a tap plays the full video with sound.
 */
function PromoPhone() {
  const teaser = useRef<HTMLVideoElement>(null);
  const full = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  // Load and play the silent loop only while it's on screen; never with reduced motion or data saver on.
  useEffect(() => {
    const v = teaser.current;
    const el = wrap.current;
    if (!v || !el || playing) return;
    const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || c?.saveData) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = `${base}video/tourism-websites-teaser.mp4`;
          void v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [playing]);

  const play = () => {
    setPlaying(true);
    requestAnimationFrame(() => void full.current?.play().catch(() => {}));
  };

  return (
    <div className="pfw" ref={wrap} data-r="scale">
      <div className="pf-halo" aria-hidden="true" />
      <div className="pf">
        <span className="pf-b v1" aria-hidden="true" />
        <span className="pf-b v2" aria-hidden="true" />
        <span className="pf-b pw" aria-hidden="true" />
        <div className="pf-scr">
          <div className="pf-st" aria-hidden="true">
            <span>9:41</span>
            <span className="pf-isl" />
            <span className="pf-ic">
              <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.3" y="5" width="3" height="6" rx="1" /><rect x="8.6" y="2.5" width="3" height="8.5" rx="1" /><rect x="12.9" y="0" width="3" height="11" rx="1" /></svg>
              <svg width="22" height="11" viewBox="0 0 22 11" fill="none"><rect x=".5" y=".5" width="18" height="10" rx="3" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="13" height="7" rx="1.6" fill="currentColor" /><rect x="19.5" y="3.5" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".5" /></svg>
            </span>
          </div>
          <div className="pf-vid">
            {playing ? (
              <video
                ref={full}
                src={`${base}video/tourism-websites.mp4`}
                poster={`${base}video/tourism-websites-poster.webp`}
                controls
                playsInline
                onEnded={() => setPlaying(false)}
                aria-label="How a modern tourism website turns foreign tourists into direct bookings"
              />
            ) : (
              <>
                <video ref={teaser} poster={`${base}video/tourism-websites-teaser-poster.webp`} muted loop playsInline preload="none" aria-hidden="true" />
                <button type="button" className="pf-play" onClick={play} aria-label="Play the full video with sound (1 minute 35 seconds)">
                  <span className="pf-live"><i />Preview</span>
                  <span className="pf-pbtn">
                    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
                  </span>
                  <span className="pf-cta">
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
                    Tap to watch with sound · 1:35
                  </span>
                </button>
                <div className="pf-rail" aria-hidden="true">
                  <span><Icon d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" fill /></span>
                  <span><Icon d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z" /></span>
                  <span><Icon d="m22 2-7 20-4-9-9-4 20-7z" /></span>
                </div>
              </>
            )}
          </div>
          <div className="pf-meta">
            <img src={asset("trex-mark-on-dark.webp")} alt="" width={34} height={34} />
            <span className="col pf-who">
              <b>trexlabs</b>
              <span className="pf-sub">
                <img className="pf-flag" src={asset("flag-lk.png")} alt="" width={14} height={10} />
                Sri Lanka
              </span>
            </span>
            <Link to="/contact?service=Website#quote" className="pf-follow">Get a quote</Link>
          </div>
          <span className="pf-home" aria-hidden="true" />
        </div>
      </div>
      <div className="pf-toast t1" aria-hidden="true">
        <span className="pf-ti wa">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8a11.5 11.5 0 0 1-4.5-4c-.3-.4-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.6-.1 1.2z" /></svg>
        </span>
        <span className="col">
          <b>New inquiry · UK</b>
          <span>“7-day Sri Lanka tour in March?”</span>
        </span>
      </div>
      <div className="pf-toast t2" aria-hidden="true">
        <span className="pf-ti ok">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </span>
        <span className="col">
          <b>Direct booking confirmed</b>
          <span>Sigiriya & Kandy · no commission</span>
        </span>
      </div>
    </div>
  );
}

/** Tourism-website promo video in a phone frame, with what clients get and a Sri Lanka destination ticker. */
export function TourismPromo({ tone }: { tone: Tone }) {
  return (
    <section className={`${tone} sect adf`} id="tourism-websites">
      <div className="gridbg" />
      <div className="wrap adf-grid">
        <PromoPhone />
        <div className="col adf-head">
          <span className="eyebrow" data-r="">Tourism websites for Sri Lanka</span>
          <Split as="h2" className="h2">Turn this season’s foreign tourists into direct bookings.</Split>
          <p className="lead" data-r="" data-d=".15">
            Travellers planning Sri Lanka search, compare and book online. A modern website puts your hotel, tours or transfers in front of them, and turns their visit into a WhatsApp inquiry or a direct booking.
          </p>
        </div>
        <div className="col adf-body">
          <ul className="adf-pts" data-r="" data-d=".2">
            {POINTS.map((p) => (
              <li key={p}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
          <div className="row" style={{ gap: "12px", flexWrap: "wrap" }} data-r="" data-d=".25">
            <Link to="/contact?service=Website#quote" className="btn p">
              Get a free quote <Arrow />
            </Link>
          </div>
        </div>
      </div>
      <div className="adf-tick" aria-label="Sri Lankan destinations we build for">
        <div className="adf-track">
          {[...PLACES, ...PLACES].map(([n, c], i) => (
            <span key={i} aria-hidden={i >= PLACES.length}>
              <b>{n}</b>
              <em>{c}</em>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
