import { useEffect, useId, useMemo, useRef, useState } from "react";
import { REGIONS, allCountries, regionChosen, setRegion, useRegion, type Region } from "../lib/region";

/** A country's round flag (flag-icons), or a globe for "Other countries". */
export function Flag({ r, size = 20 }: { r: Region | null; size?: number }) {
  if (r && r.code !== "INTL")
    // Square flag files from the flag-icons library (public/flags), loaded only when shown.
    return <img className="rg-flag" src={`/flags/${r.code.toLowerCase()}.svg`} alt="" width={size} height={size} loading="lazy" decoding="async" style={{ width: size, height: size }} />;
  return (
    <span className="rg-flag rg-globe" style={{ width: size, height: size }} aria-hidden="true">
      <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    </span>
  );
}

function Option({ x, on, onPick }: { x: Region; on: boolean; onPick: () => void }) {
  return (
    <li role="option" aria-selected={on}>
      <button type="button" onClick={onPick}>
        <Flag r={x} size={22} />
        <span>{x.name}</span>
        {on && (
          <svg className="rg-tick" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
      </button>
    </li>
  );
}

/** Every country with its flag: our markets first, then a searchable A to Z list. Used in the header menu and the cookie banner. */
function RegionList({ onPick }: { onPick?: () => void }) {
  const r = useRegion();
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    const rest = allCountries().filter((x) => !x.market);
    return t ? allCountries().filter((x) => x.name.toLowerCase().includes(t) || x.code.toLowerCase() === t || x.short.toLowerCase() === t) : rest;
  }, [q]);
  const pick = (code: string) => {
    setRegion(code);
    onPick?.();
  };
  return (
    <div className="rg-wrap">
      <label className="rg-search">
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M21 21l-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z" /></svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your country" aria-label="Search your country" autoComplete="off" />
      </label>
      <div className="rg-scroll" data-lenis-prevent="">
        {!q && <span className="rg-sub">Where we work</span>}
        {!q && (
          <ul className="rg-list" role="listbox" aria-label="Our markets">
            {REGIONS.map((x) => (
              <Option key={x.code} x={x} on={r?.code === x.code} onPick={() => pick(x.code)} />
            ))}
          </ul>
        )}
        {!q && <span className="rg-sub">All countries</span>}
        <ul className="rg-list" role="listbox" aria-label="Choose your country">
          {list.map((x) => (
            <Option key={x.code} x={x} on={r?.code === x.code} onPick={() => pick(x.code)} />
          ))}
          {!list.length && <li className="rg-none">No country found</li>}
        </ul>
      </div>
    </div>
  );
}

/** Header button showing the visitor's country flag, with a menu to change it. */
export function RegionPicker() {
  const r = useRegion();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const off = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", off);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <div className="rg" ref={box}>
      <button
        type="button"
        className="rg-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Country: ${r?.name ?? "choose"}. Change country`}
        title={r ? `${r.name} · change country` : "Choose your country"}
        onClick={() => setOpen((o) => !o)}
      >
        <Flag r={r} size={22} />
        <svg className="rg-chev" aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="rg-menu" id={id} data-lenis-prevent="">
          <span className="rg-k">Where are you based?</span>
          <RegionList onPick={() => setOpen(false)} />
          <span className="rg-note">We use this to show the right contact details and examples for your market.</span>
        </div>
      )}
    </div>
  );
}

const CONSENT = "trex-consent";
declare global {
  interface Window {
    trexLoadGA?: () => void;
  }
}

/**
 * First-visit banner: confirms the visitor's country (with its flag) and asks about cookies.
 * "Accept all" also turns on analytics (Google Analytics, if VITE_GA_ID is set); "Essential only" keeps just
 * the settings this site needs (theme, country, this choice).
 */
export function CookieConsent() {
  const r = useRegion();
  const [show, setShow] = useState(false);
  const [pick, setPick] = useState(false);
  const [more, setMore] = useState(false);

  useEffect(() => {
    let done = false;
    try {
      done = !!localStorage.getItem(CONSENT);
    } catch {
      done = true; // storage blocked: don't nag on every page
    }
    const reopen = () => setShow(true);
    window.addEventListener("trex-cookie-settings", reopen);
    if (done) return () => window.removeEventListener("trex-cookie-settings", reopen);
    const t = setTimeout(() => setShow(true), 1400);
    return () => {
      clearTimeout(t);
      window.removeEventListener("trex-cookie-settings", reopen);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("ck-open", show);
    return () => document.documentElement.classList.remove("ck-open");
  }, [show]);

  const decide = (v: "all" | "essential") => {
    try {
      localStorage.setItem(CONSENT, v);
      // Keep the guessed country as the visitor's choice once they've seen and accepted it.
      if (r && !regionChosen()) setRegion(r.code);
    } catch {
      /* ignore */
    }
    if (v === "all") window.trexLoadGA?.();
    setShow(false);
  };

  if (!show) return null;
  return (
    <div className="ck" role="dialog" aria-modal="false" aria-labelledby="ck-t" data-lenis-prevent="">
      <div className="ck-region">
        <Flag r={r} size={26} />
        <span className="col" style={{ minWidth: 0 }}>
          <span className="ck-k">{r?.code === "INTL" ? "Visiting from abroad?" : "Visiting from"}</span>
          <b>{r?.name ?? "…"}</b>
        </span>
        <button type="button" className="ck-change" aria-expanded={pick} onClick={() => setPick((p) => !p)}>
          {pick ? "Done" : "Change"}
        </button>
      </div>
      {pick && <RegionList onPick={() => setPick(false)} />}
      <h2 className="ck-t" id="ck-t">
        Cookies on trexlabs.net
      </h2>
      <p className="ck-p">
        <span className="ck-long">
          We use essential cookies to remember your settings, like your country and light or dark mode. With your OK, we also use analytics
          cookies to see which pages help visitors most. No ads, and we never sell your data.
        </span>
        <span className="ck-short">Cookies keep your settings. With your OK, anonymous analytics too. No ads, never sold.</span>
      </p>
      {more && (
        <ul className="ck-list">
          <li>
            <b>Essential</b> · always on. Your country, theme and this choice, stored only in your browser.
          </li>
          <li>
            <b>Analytics</b> · optional. Anonymous visit statistics (Google Analytics, IP anonymised).
          </li>
        </ul>
      )}
      <div className="ck-btns">
        <button type="button" className="btn p sm" onClick={() => decide("all")}>
          Accept all
        </button>
        <button type="button" className="btn g sm" onClick={() => decide("essential")}>
          Essential only
        </button>
      </div>
      <div className="ck-legal">
        <a href="/privacy">Privacy &amp; cookies</a>
        <button type="button" className="ck-more" aria-expanded={more} onClick={() => setMore((m) => !m)}>
          {more ? "Less" : "Details"}
        </button>
      </div>
    </div>
  );
}
