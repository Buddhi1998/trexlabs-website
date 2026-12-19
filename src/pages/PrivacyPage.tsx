import { CONTACT } from "../data/company";

/** Plain-English privacy and cookie notice, matching what this website actually does. */
const ITEMS: { t: string; p: string[] }[] = [
  {
    t: "Who we are",
    p: [
      `Trex Labs (Pvt) Ltd, a company registered in Sri Lanka (Reg. ${CONTACT.regNo}), ${CONTACT.office}. Contact us about privacy at ${CONTACT.email} or ${CONTACT.mobile}.`,
    ],
  },
  {
    t: "What we collect",
    p: [
      "Quote and contact requests: the details you type (name, email, WhatsApp or phone number, country, business and your message). They are emailed to our team so we can reply.",
      "WhatsApp: if you tap a WhatsApp button, the conversation happens in WhatsApp under WhatsApp's own privacy policy.",
      "Your country: guessed from your connection or browser time zone to show the right contact details and examples. Only a two-letter country code is used; we don't store your IP address.",
    ],
  },
  {
    t: "Cookies and similar storage",
    p: [
      "Essential (always on): your country, light or dark mode and your cookie choice, saved only in your own browser.",
      "Analytics (only if you choose “Accept all”): anonymous visit statistics with Google Analytics, with IP anonymisation. We use them to see which pages help visitors most.",
      "We don't use advertising cookies and we never sell your data.",
    ],
  },
  {
    t: "How we use and keep your information",
    p: [
      "Only to answer your request, prepare a quote and, if you become a client, deliver and support your project. We keep inquiry details only as long as needed for that, or as the law requires.",
    ],
  },
  {
    t: "Your choices",
    p: [
      "You can change your cookie choice at any time with “Cookie settings” in the footer, or clear this site's data in your browser.",
      `You can ask us to see, correct or delete the details you sent us by emailing ${CONTACT.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <section className="light sect legal">
      <div className="wrap" style={{ maxWidth: "820px" }}>
        <span className="eyebrow" data-r="">Privacy &amp; cookies</span>
        <h1 className="h2" data-r="" data-d=".05" style={{ marginTop: "18px" }}>
          How we handle your information.
        </h1>
        <p className="lead" data-r="" data-d=".1" style={{ marginTop: "18px" }}>
          Short and in plain words: what this website collects, why, and the choices you have.
        </p>
        <div className="legal-list">
          {ITEMS.map((it) => (
            <div key={it.t} className="legal-item" data-r="">
              <h2 className="h4">{it.t}</h2>
              {it.p.map((x) => (
                <p key={x}>{x}</p>
              ))}
            </div>
          ))}
        </div>
        <p className="small" style={{ marginTop: "36px" }}>Last updated December 2026.</p>
      </div>
    </section>
  );
}
