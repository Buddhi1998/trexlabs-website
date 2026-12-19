import { useEffect, useId, useRef, useState } from "react";
import { asset } from "../lib/asset";
import { REGIONS, regionChosen, setRegion, useRegion, type Region } from "../lib/region";

/** A country's flag, or a globe for "Other countries". */
export function Flag({ r, size = 20 }: { r: Region | null; size?: number }) {
  if (r?.flag)
    return <img className="rg-flag" src={asset(r.flag)} alt="" width={size} height={size} style={{ width: size, height: size }} />;
  return (
    <span className="rg-flag rg-globe" style={{ width: size, height: size }} aria-hidden="true">
      <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    </span>
  );
}

/** The list of countries; used in the header menu and the cookie banner. */
function RegionList({ onPick }: { onPick?: () => void }) {
  const r = useRegion();
  return (
    <ul className="rg-list" role="listbox" aria-label="Choose your country">
      {REGIONS.map((x) => (
        <li key={x.code} role="option" aria-selected={r?.code === x.code}>
          <button
            type="button"
            onClick={() => {
              setRegion(x.code);
              onPick?.();
            }}
          >
            <Flag r={x} size={22} />
            <span>{x.name}</span>
            {r?.code === x.code && (
              <svg className="rg-tick" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            )}
          </button>
        </li>
      ))}
    </ul>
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
        We use essential cookies to remember your settings, like your country and light or dark mode. With your OK, we also use analytics
        cookies to see which pages help visitors most. No ads, and we never sell your data.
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
        <button type="button" className="ck-more" aria-expanded={more} onClick={() => setMore((m) => !m)}>
          {more ? "Less" : "Details"}
        </button>
      </div>
      <div className="ck-legal">
        <a href="/privacy">Privacy &amp; cookies</a>
      </div>
    </div>
  );
}
