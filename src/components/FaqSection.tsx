import { Split } from "./Split";
import { FAQ } from "../data/faq";

/** The FAQ block: visible answers for visitors plus FAQPage structured data for search and answer engines. */
export function FaqSection({ tone }: { tone: "light" | "dark" }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className={`${tone} sect`} id="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="wrap">
        <div className="col center mx" style={{ gap: "22px", maxWidth: "760px", alignItems: "center" }}>
          <span className="eyebrow" data-r="">FAQ</span>
          <Split as="h2" className="h2">Questions travel businesses ask us.</Split>
          <p className="lead" data-r="" data-d=".15">
            Tourism OS, AI, pricing, integrations — the short answers. Anything else, write to us.
          </p>
        </div>
        <div className="faq" style={{ marginTop: "48px" }}>
          {FAQ.map((f, i) => (
            <div className="qa" key={f.q} data-r="" data-d={((i % 2) * 0.06 + Math.floor(i / 2) * 0.03).toFixed(2)}>
              <h3 className="h4">{f.q}</h3>
              <p className="small">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
