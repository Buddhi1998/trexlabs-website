import { useEffect, useRef, useState, type ReactNode } from "react";
import { WaIcon } from "./WhatsAppButton";

/**
 * The live-looking notifications round the hero globe. They "arrive" one after another with a small pop;
 * on phones only the newest shows, under the globe. A bell button lets the visitor turn on a soft chime
 * (browsers only allow sound after a tap, so it is always off until they ask for it).
 */

const ITEMS: { cls: string; t: string; s: string; ico: ReactNode; bg: string }[] = [
  { cls: "hf-1", t: "New inquiry from London", s: "7-day Sri Lanka tour for 2", bg: "#25D366", ico: <WaIcon size={17} /> },
  {
    cls: "hf-2",
    t: "AI reply sent in 4 sec",
    s: "Itinerary and quote attached",
    bg: "linear-gradient(135deg,#1A56DB,#12E2F0)",
    ico: (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
      </svg>
    ),
  },
  {
    cls: "hf-3",
    t: "Booking confirmed",
    s: "Yala safari · Day 5",
    bg: "#FF6B4A",
    ico: (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
  },
];

const EVERY = 4000;

/** A soft two-note chime made in the browser (no sound file to download). */
function chime(ctx: AudioContext, n: number) {
  const now = ctx.currentTime;
  const notes = n === 2 ? [783.99, 1046.5, 1318.5] : n === 1 ? [880, 1318.5] : [659.25, 987.77];
  notes.forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = f;
    const t = now + i * 0.09;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.07, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.6);
  });
}

export function HeroFeed() {
  const [idx, setIdx] = useState(-1);
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const soundRef = useRef(false);
  soundRef.current = sound;

  useEffect(() => {
    const el = root.current?.closest(".hero") ?? root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      setIdx(0);
      return;
    }
    let timer = 0;
    let first = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      window.clearTimeout(first);
      if (!e.isIntersecting) return;
      first = window.setTimeout(() => setIdx((i) => (i + 1) % ITEMS.length), 900);
      timer = window.setInterval(() => setIdx((i) => (i + 1) % ITEMS.length), EVERY);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
      window.clearTimeout(first);
    };
  }, []);

  useEffect(() => {
    if (idx < 0 || !soundRef.current || !audio.current || document.hidden) return;
    chime(audio.current, idx);
  }, [idx]);

  const toggle = () => {
    const next = !sound;
    if (next) {
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audio.current ??= new AC();
        void audio.current.resume();
        chime(audio.current, Math.max(0, idx));
      } catch {
        return;
      }
    }
    setSound(next);
  };

  return (
    <div className="hf-feed" ref={root}>
      {ITEMS.map((it, i) => (
        <div key={it.cls} className={"float glass island hf " + it.cls + (i === idx ? " now" : "") + (idx >= 0 ? " live" : "")} aria-hidden="true">
          <div className="row" style={{ gap: "12px", alignItems: "center" }}>
            <span className="hf-ico" style={{ background: it.bg }}>
              {it.ico}
            </span>
            <div>
              <div className="t">{it.t}</div>
              <div className="s">{it.s}</div>
            </div>
          </div>
        </div>
      ))}
      <button type="button" className={"hf-bell" + (sound ? " on" : "")} onClick={toggle} aria-pressed={sound} title={sound ? "Turn notification sound off" : "Turn notification sound on"}>
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          {!sound && <path d="M3 3l18 18" />}
        </svg>
        <span>{sound ? "Sound on" : "Sound"}</span>
      </button>
    </div>
  );
}
