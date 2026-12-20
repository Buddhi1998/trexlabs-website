import { track } from "../lib/track";
import { GlobeLazy } from "../components/GlobeLazy";
import { Split } from "../components/Split";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { checkEmail, checkPhone, sendQuote } from "../lib/quote";
import { allCountries, useRegion } from "../lib/region";
import { DIAL } from "../data/dialCodes";
import { CONTACT } from "../data/company";
import { WaIcon } from "../components/WhatsAppButton";
import { VisitOffice, OverseasNote } from "../sections/Trust";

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
  // Country picker: starts on the visitor's country (from their region) and sets the phone's country code.
  const [country, setCountry] = useState("");
  // Country names come from the browser, so the list is filled in once the page is running (keeps the prebuilt page identical).
  const [listReady, setListReady] = useState(false);
  useEffect(() => setListReady(true), []);
  const countryTouched = useRef(false);
  const autoPrefix = useRef("");
  const prefix = country && DIAL[country] ? `+${DIAL[country]}` : "";

  /** Puts the chosen country's code at the start of the phone number, without touching a number they typed themselves. */
  const applyPrefix = (code: string) => {
    const el = form.current?.querySelector<HTMLInputElement>("#w");
    const dial = DIAL[code];
    if (!el || !dial) return;
    const next = `+${dial} `;
    const cur = el.value.trim();
    const prev = autoPrefix.current.trim();
    if (!cur || cur === prev) el.value = next;
    else if (prev && cur.startsWith(prev)) el.value = next + cur.slice(prev.length).trimStart();
    else return; // their own number with its own code: leave it
    autoPrefix.current = next;
    setErrs((o) => ({ ...o, phone: undefined }));
  };

  const region = useRegion();
  useEffect(() => {
    if (!region || region.code === "INTL" || countryTouched.current) return;
    setCountry(region.code);
    applyPrefix(region.code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region]);

  const pickCountry = (code: string) => {
    countryTouched.current = true;
    setCountry(code);
    applyPrefix(code);
  };
  type Errs = Partial<Record<"name" | "email" | "phone", string>>;
  const [errs, setErrs] = useState<Errs>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [waOpened, setWaOpened] = useState(false);
  const [sentName, setSentName] = useState("");
  const [waText, setWaText] = useState("");

  /** Reads the form into labelled lines, used for both the email and the WhatsApp message. */
  const read = () => {
    const d = new FormData(form.current!);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const phone = checkPhone(v("phone"), prefix);
    const fields: Record<string, string> = {
      Name: v("name"),
      Email: v("email"),
      "WhatsApp / phone": phone.ok ? phone.value : v("phone"),
      Country: allCountries().find((c) => c.code === v("country"))?.name ?? "",
      Business: v("company"),
      "Business type": v("type"),
      "Interested in": d.getAll("service").map(String).filter(Boolean).join(", "),
      "Main goal": v("goal"),
      "Wants to start": v("timeline"),
      "About it": v("message"),
    };
    return { v, phone, fields };
  };

  /** Checks the fields and shows a clear message under each one that needs fixing. */
  const validate = (needEmail: boolean) => {
    const { v, phone } = read();
    const e: Errs = {};
    if (!v("name")) e.name = "Please tell us your name.";
    if (needEmail && !checkEmail(v("email")))
      e.email = v("email") ? "This email address doesn't look right. Please check it." : "Please add your email so we can send the quote.";
    else if (!needEmail && v("email") && !checkEmail(v("email"))) e.email = "This email address doesn't look right. Please check it.";
    if (!phone.ok) e.phone = phone.msg;
    setErrs(e);
    const first = (["name", "email", "phone"] as const).find((k) => e[k]);
    if (first) {
      const el = form.current?.querySelector<HTMLInputElement>(`[name="${first}"]`);
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    }
    return !first;
  };

  const clearErr = (k: keyof Errs) => {
    if (errs[k]) setErrs((o) => ({ ...o, [k]: undefined }));
  };

  const waMessage = () => {
    const { fields } = read();
    const lines = ["Hi Trex Labs, I'd like a free quote."];
    for (const [k, val] of Object.entries(fields)) if (val) lines.push(`${k}: ${val}`);
    return lines.join("\n");
  };

  /** Sends what's typed as a WhatsApp message, for visitors who'd rather chat than wait for email. */
  const sendOnWhatsApp = () => {
    if (!validate(false)) return;
    const { fields } = read();
    window.open(CONTACT.whatsappChat(waMessage()), "_blank", "noopener,noreferrer");
    track("generate_lead", { form: "quote_whatsapp", country: fields.Country || "", business_type: fields["Business type"] || "" });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || !validate(true)) return;
    const d = new FormData(form.current!);
    if (String(d.get("_honey") ?? "")) return; // only spam bots fill this hidden field
    setStatus("sending");
    const { fields } = read();
    setWaText(waMessage());
    const ok = await sendQuote(fields);
    setSentName(fields.Name.split(" ")[0]);
    setStatus(ok ? "sent" : "failed");
    // No names, emails or phone numbers go to Google: only the country and business type.
    track("generate_lead", { form: ok ? "quote" : "quote_whatsapp", country: fields.Country || "", business_type: fields["Business type"] || "" });
    if (!ok) {
      // Email didn't go through: hand the same details to WhatsApp so the request isn't lost.
      const w = window.open(CONTACT.whatsappChat(waMessage()), "_blank");
      if (w) w.opener = null;
      setWaOpened(!!w);
    }
  };

  const err = (k: keyof Errs) =>
    errs[k] ? (
      <span className="field-err" id={`${k}-err`} role="alert">
        {errs[k]}
      </span>
    ) : null;
  const errProps = (k: keyof Errs) => ({
    "aria-invalid": errs[k] ? true : undefined,
    "aria-describedby": errs[k] ? `${k}-err` : undefined,
    onInput: () => clearErr(k),
  });

  if (status === "sent")
    return (
      <div id="quote" className="glass col quote-form quote-done" style={{ borderRadius: "32px", padding: "clamp(26px,4vw,48px)", gap: "18px", scrollMarginTop: "96px" }} role="status">
        <span className="qd-ico" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h2 className="h3">Thank you{sentName ? `, ${sentName}` : ""}. Your request is with our team.</h2>
        <p className="lead" style={{ fontSize: "17px" }}>
          We'll reply within one working day with a clear scope, price and timeline.
        </p>
        <p className="small">Want an answer sooner? Send the same details on WhatsApp.</p>
        <a className="btn wa-btn" href={CONTACT.whatsappChat(waText)} target="_blank" rel="noopener noreferrer">
          <WaIcon size={20} /> Continue on WhatsApp
        </a>
      </div>
    );

  if (status === "failed")
    return (
      <div id="quote" className="glass col quote-form quote-done" style={{ borderRadius: "32px", padding: "clamp(26px,4vw,48px)", gap: "18px", scrollMarginTop: "96px" }} role="status">
        <span className="qd-ico wa" aria-hidden="true">
          <WaIcon size={30} />
        </span>
        <h2 className="h3">{sentName ? `${sentName}, one` : "One"} tap and your request is with us.</h2>
        <p className="lead" style={{ fontSize: "17px" }}>
          {waOpened
            ? "We’ve opened WhatsApp with your details already written. Just press send and our team will reply there."
            : "Our email form isn’t answering right now, so we’ve put your details into a WhatsApp message instead. Press the button and then send."}
        </p>
        <a className="btn wa-btn" href={CONTACT.whatsappChat(waText)} target="_blank" rel="noopener noreferrer">
          <WaIcon size={20} /> {waOpened ? "Open WhatsApp again" : "Send on WhatsApp"}
        </a>
        <p className="small">
          Or email <a className="link" href="mailto:info@trexlabs.net">info@trexlabs.net</a> or call <a className="link" href={CONTACT.callHref}>{CONTACT.mobile}</a>.{" "}
          <button type="button" className="link" onClick={() => setStatus("idle")}>Back to the form</button>
        </p>
      </div>
    );

  return (
    <form ref={form} id="quote" className="glass col quote-form" onSubmit={onSubmit} noValidate style={{ borderRadius: "32px", padding: "clamp(22px,4vw,44px)", gap: "20px", scrollMarginTop: "96px" }} data-r="scale" data-d=".2" aria-label="Get a free quote">
      <div className="col" style={{ gap: "8px" }}>
        <span className="tag">Free · no obligation</span>
        <h2 className="h3">Get a free quote</h2>
        <p className="small">A clear scope, price and timeline within one working day.</p>
      </div>
      <div className="grid2" style={{ gap: "16px" }}>
        <div className="field">
          <label htmlFor="n">Your name</label>
          <input id="n" name="name" autoComplete="name" required {...errProps("name")} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor="e">Email</label>
          <input id="e" name="email" type="email" autoComplete="email" required {...errProps("email")} />
          {err("email")}
        </div>
      </div>
      <div className="grid2" style={{ gap: "16px" }}>
        <div className="field">
          <label htmlFor="w">WhatsApp or phone number</label>
          <input
            id="w"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder={prefix ? `${prefix} your number` : "+94 77 123 4567"}
            required
            {...errProps("phone")}
            onBlur={(e) => {
              const c = checkPhone(e.currentTarget.value, prefix);
              if (e.currentTarget.value.trim() && !c.ok) setErrs((o) => ({ ...o, phone: c.msg }));
            }}
          />
          {err("phone") ?? <span className="field-hint">With country code, so we can call or WhatsApp you back.</span>}
        </div>
        <div className="field">
          <label htmlFor="ct">Country</label>
          <select id="ct" name="country" autoComplete="country" value={country} onChange={(e) => pickCountry(e.currentTarget.value)}>
            <option value="">Choose your country</option>
            {listReady &&
              allCountries().map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name + (DIAL[c.code] ? ` (+${DIAL[c.code]})` : "")}
                </option>
              ))}
          </select>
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
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <button className="btn p" type="submit" disabled={status === "sending"} aria-busy={status === "sending" || undefined}>
        {status === "sending" ? "Sending… " : "Get my free quote "}
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
      <span className="wa-alt">or</span>
      <button className="btn wa-btn" type="button" onClick={sendOnWhatsApp}>
        <WaIcon size={20} /> Send this on WhatsApp
      </button>
      <p className="small form-note" aria-live="polite">
        {Object.values(errs).some(Boolean)
            ? "Please fix the highlighted fields."
            : "We reply within one working day. Your details are only used to answer you."}
      </p>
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
          <a className="qcall" href={CONTACT.callHref} data-r="" data-d=".35">
            <span className="qcall-ico" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
            </span>
            <span className="col" style={{ gap: "3px" }}>
              <b>Prefer to talk? Call {CONTACT.mobile}</b>
              <span className="small">A free chat with no obligation. Tap to call now.</span>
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
      <VisitOffice tone="light" />
      <OverseasNote tone="light" />
      <ContactGlobe />
    </>
  );
}
