import { GlobeLazy } from "../components/GlobeLazy";
import { Split } from "../components/Split";
import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { onPreviewSubmit } from "../lib/previewForm";
import { CONTACT } from "../data/company";
import { WaIcon } from "../components/WhatsAppButton";

const SERVICES = ["Tourism OS", "Website", "Mobile app", "Business system", "AI", "Salon solution", "Marketing", "Growth & sales"];

/** The "Get a free quote" form. A ?service= link (from any "Get a quote" button) ticks that service. */
function QuoteForm() {
  const [params] = useSearchParams();
  const pre = params.get("service");
  const form = useRef<HTMLFormElement>(null);
  // Prebuilt pages are made without the ?service= part, so tick the chosen service once in the browser too.
  useEffect(() => {
    if (!pre || !form.current) return;
    form.current.querySelectorAll<HTMLInputElement>('input[name="service"]').forEach((i) => {
      if (i.value === pre) i.checked = true;
    });
    if (pre === "Salon solution") {
      const sel = form.current.querySelector<HTMLSelectElement>("#t");
      if (sel) sel.value = "Salon, spa or beauty";
    }
  }, [pre]);
  /** Sends what's typed so far as a WhatsApp message, for visitors who'd rather chat than wait for email. */
  const sendOnWhatsApp = () => {
    const f = form.current;
    if (!f) return;
    const d = new FormData(f);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const services = d.getAll("service").map(String).filter(Boolean);
    const lines = [
      "Hi Trex Labs, I'd like a free quote.",
      v("name") && `Name: ${v("name")}`,
      v("company") && `Business: ${v("company")}`,
      v("type") && `Type: ${v("type")}`,
      v("country") && `Country: ${v("country")}`,
      services.length > 0 && `Interested in: ${services.join(", ")}`,
      v("goal") && `Main goal: ${v("goal")}`,
      v("message") && `About it: ${v("message")}`,
      v("email") && `Email: ${v("email")}`,
    ].filter(Boolean);
    window.open(CONTACT.whatsappChat(lines.join("\n")), "_blank", "noopener,noreferrer");
  };
  return (
    <form ref={form} id="quote" className="glass col quote-form" onSubmit={onPreviewSubmit} style={{ borderRadius: "32px", padding: "clamp(22px,4vw,44px)", gap: "20px", scrollMarginTop: "96px" }} data-r="scale" data-d=".2" aria-label="Get a free quote">
      <div className="col" style={{ gap: "8px" }}>
        <span className="tag">Free · no obligation</span>
        <h2 className="h3">Get a free quote</h2>
        <p className="small">A clear scope, price and timeline within one working day.</p>
      </div>
      <div className="grid2" style={{ gap: "16px" }}>
        <div className="field">
          <label htmlFor="n">Your name</label>
          <input id="n" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="e">Email</label>
          <input id="e" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="grid2" style={{ gap: "16px" }}>
        <div className="field">
          <label htmlFor="w">WhatsApp or phone</label>
          <input id="w" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
        </div>
        <div className="field">
          <label htmlFor="ct">Country</label>
          <input id="ct" name="country" autoComplete="country-name" />
        </div>
      </div>
      <div className="grid2" style={{ gap: "16px" }}>
        <div className="field">
          <label htmlFor="c">Company</label>
          <input id="c" name="company" autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="t">Business type</label>
          <select id="t" name="type" defaultValue={pre === "Salon solution" ? "Salon, spa or beauty" : undefined}>
            <option>Travel agency</option>
            <option>Tour operator or DMC</option>
            <option>Hotel or resort</option>
            <option>Transfers or safaris</option>
            <option>Wellness or Ayurveda</option>
            <option>Salon, spa or beauty</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <fieldset className="field" style={{ border: "0" }}>
        <legend style={{ font: "600 13px/1 Inter", opacity: ".8", marginBottom: "10px" }}>What do you need?</legend>
        <div className="seg">
          {SERVICES.map((v) => (
            <label key={v}>
              <input type="checkbox" name="service" defaultValue={v} defaultChecked={pre === v} />
              <span>{v === "AI" ? "AI assistant" : v}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid2" style={{ gap: "16px" }}>
        <div className="field">
          <label htmlFor="g">Main goal</label>
          <select id="g" name="goal">
            <option>More inquiries</option>
            <option>More direct bookings</option>
            <option>Less admin for my team</option>
            <option>A new website or app</option>
            <option>Something else</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="tl">When do you want to start?</label>
          <select id="tl" name="timeline">
            <option>As soon as possible</option>
            <option>Within a month</option>
            <option>In 1–3 months</option>
            <option>Just exploring</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="m">Tell us a little about it</label>
        <textarea id="m" name="message" placeholder="What you sell, where your guests come from, what’s not working today…" />
      </div>
      <button className="btn p" type="submit">
        {"Get my free quote "}
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
      <span className="wa-alt">or</span>
      <button className="btn wa-btn" type="button" onClick={sendOnWhatsApp}>
        <WaIcon size={20} /> Send this on WhatsApp
      </button>
      <p className="small form-note" aria-live="polite">Design preview: this form isn’t connected yet.</p>
    </form>
  );
}


function ContactIntro() {
  return (
    <section className="hero dark" style={{ minHeight: "auto", padding: "160px 0 120px" }}>
      <div className="aurora">
        <i />
        <i />
        <i />
      </div>
      <div className="gridbg" />
      <div className="wrap split2" style={{ alignItems: "start", position: "relative", zIndex: "2" }}>
        <div className="col" style={{ gap: "26px" }}>
          <span className="eyebrow" data-r="">Contact</span>
          <Split as="h1" className="h1">{"Let’s build what your guests "}<span className="grad">love.</span></Split>
          <p className="lead" data-r="" data-d=".3">
            Tell us what you need: more inquiries, more bookings or less admin. You’ll get a free, no-obligation quote within one working day, wherever you are.
          </p>
          <a className="btn p mob-only" href="#quote" data-r="" data-d=".32" style={{ alignSelf: "flex-start" }} onClick={(e) => { e.preventDefault(); document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
            Get a free quote ↓
          </a>
          <a className="qcall" href={CONTACT.quickCallUrl} target="_blank" rel="noopener noreferrer" data-r="" data-d=".35">
            <span className="qcall-ico" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
            </span>
            <span className="col" style={{ gap: "3px" }}>
              <b>Prefer to talk? Book a quick 10‑minute call</b>
              <span className="small">No long meetings. Tap to pick a time on WhatsApp.</span>
            </span>
          </a>
          <div className="col" style={{ gap: "14px" }} data-r="" data-d=".4">
            <a className="row" style={{ gap: "14px", alignItems: "center" }} href="tel:+94114917060">
              <span className="ico sm">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <path d="M12 18h.01" />
                </svg>
              </span>
              +94 11 491 7060
            </a>
            <a className="row" style={{ gap: "14px", alignItems: "center" }} href={CONTACT.whatsappChat()} target="_blank" rel="noopener noreferrer">
              <span className="ico sm wa-ico">
                <WaIcon size={20} />
              </span>
              <span className="col" style={{ gap: "2px" }}>
                <span>Chat on WhatsApp · {CONTACT.mobile}</span>
                <span className="small">Usually replies within minutes</span>
              </span>
            </a>
            <a className="row" style={{ gap: "14px", alignItems: "center" }} href="mailto:info@trexlabs.net">
              <span className="ico sm co">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </span>
              info@trexlabs.net
            </a>
            <span className="row" style={{ gap: "14px", alignItems: "center" }}>
              <span className="ico sm">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              Nugegoda, Sri Lanka
            </span>
          </div>
          <div className="col" data-r="" data-d=".5" style={{ marginTop: "10px" }}>
            <span className="small" style={{ letterSpacing: ".14em", textTransform: "uppercase", fontWeight: "600", marginBottom: "6px" }}>
              Time now
            </span>
            <div className="row" style={{ justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
              <span>Sri Lanka · our office</span>
              <span className="d" data-tz="Asia/Colombo" style={{ fontVariantNumeric: "tabular-nums" }}>11:13</span>
            </div>
            <div className="row" style={{ justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
              <span>United Kingdom</span>
              <span className="d" data-tz="Europe/London" style={{ fontVariantNumeric: "tabular-nums" }}>05:43</span>
            </div>
            <div className="row" style={{ justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
              <span>Australia (Sydney)</span>
              <span className="d" data-tz="Australia/Sydney" style={{ fontVariantNumeric: "tabular-nums" }}>16:43</span>
            </div>
            <div className="row" style={{ justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
              <span>New Zealand</span>
              <span className="d" data-tz="Pacific/Auckland" style={{ fontVariantNumeric: "tabular-nums" }}>18:43</span>
            </div>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}

function ContactGlobe() {
  return (
    <section className="dark" style={{ position: "relative", overflow: "hidden", height: "clamp(420px,50vw,640px)" }}>
      <div className="globe-wrap" style={{ position: "absolute", left: "50%", top: "-10%", width: "min(900px,120vw)", maxWidth: "none", transform: "translateX(-50%)" }}>
        <GlobeLazy config={{ lat: 8, lon: 80, spin: 0.04, labels: "all", focus: "lk" }} label="Rotating globe showing Trex Labs in Sri Lanka connected to clients in the United Kingdom, Australia and New Zealand. Drag to turn it." />
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <ContactIntro />
      <ContactGlobe />
    </>
  );
}
