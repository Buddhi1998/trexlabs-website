import { Link, useParams } from "react-router-dom";
import { CtaSection } from "../components/CtaSection";
import { CONTACT } from "../data/company";
import { GUIDES, SERVICES_PAGES, guideBySlug, serviceBySlug, type QA, type Table } from "../data/seoPages";
import NotFound from "./NotFound";

/**
 * Service pages (/services/...) and guides (/guides/...), plus their two index pages.
 * Each opens with a direct answer (what AI search quotes), then lists, a comparison table, real work,
 * FAQs and links to related pages. The matching structured data is added in src/lib/seo.ts.
 */

function Crumbs({ trail }: { trail: { to?: string; label: string }[] }) {
  return (
    <nav className="lp-crumbs" aria-label="Breadcrumb" data-r="">
      <ol>
        {trail.map((c, i) => (
          <li key={c.label}>
            {c.to && i < trail.length - 1 ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Answer({ text }: { text: string }) {
  return (
    <div className="lp-answer" data-r="" data-d=".1">
      <span className="lp-answer-k">In short</span>
      <p>{text}</p>
    </div>
  );
}

function Actions({ topic }: { topic: string }) {
  return (
    <div className="row lp-actions" data-r="" data-d=".15">
      <Link to="/contact#quote" className="btn p">
        Get a free quote
      </Link>
      <a className="btn g" href={CONTACT.whatsappChat(`Hi Trex Labs, I'd like to talk about ${topic.toLowerCase()}.`)} target="_blank" rel="noopener">
        Ask on WhatsApp
      </a>
    </div>
  );
}

function DataTable({ t }: { t: Table }) {
  return (
    <div className="lp-table-wrap" data-r="">
      <table className="lp-table">
        <caption>{t.caption}</caption>
        <thead>
          <tr>
            {t.head.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Faq({ items, title }: { items: QA[]; title: string }) {
  return (
    <div className="lp-block">
      <h2 className="h3" data-r="">
        {title}
      </h2>
      <div className="faq lp-faq">
        {items.map((f) => (
          <div className="qa" key={f.q} data-r="">
            <h3 className="h4">{f.q}</h3>
            <p className="small">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LinkCards({ title, items }: { title: string; items: { to: string; label: string; d: string }[] }) {
  if (!items.length) return null;
  return (
    <div className="lp-block">
      <h2 className="h3" data-r="">
        {title}
      </h2>
      <div className="lp-links">
        {items.map((x) => (
          <Link key={x.to} to={x.to} className="lp-link" data-r="">
            <b>{x.label}</b>
            <span>{x.d}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

const serviceCard = (slug: string) => {
  const s = serviceBySlug(slug);
  return s ? [{ to: `/services/${s.slug}`, label: s.label, d: s.description }] : [];
};
const guideCard = (slug: string) => {
  const g = guideBySlug(slug);
  return g ? [{ to: `/guides/${g.slug}`, label: g.h1, d: g.description }] : [];
};

export function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const s = serviceBySlug(slug);
  if (!s) return <NotFound />;
  return (
    <>
      <section className="light sect lp">
        <div className="wrap lp-wrap">
          <Crumbs trail={[{ to: "/", label: "Home" }, { to: "/services", label: "Services" }, { label: s.label }]} />
          <h1 className="h2 lp-h1" data-r="" data-d=".05">
            {s.h1}
          </h1>
          <Answer text={s.answer} />
          <Actions topic={s.label} />

          <div className="lp-block">
            <h2 className="h3" data-r="">
              Who it is for
            </h2>
            <ul className="lp-ticks" data-r="">
              {s.forWho.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="lp-block">
            <h2 className="h3" data-r="">
              What you get
            </h2>
            <div className="lp-grid">
              {s.gets.map((g) => (
                <div className="lp-card" key={g.t} data-r="">
                  <h3 className="h4">{g.t}</h3>
                  <p>{g.d}</p>
                </div>
              ))}
            </div>
          </div>

          {s.table && (
            <div className="lp-block">
              <h2 className="h3" data-r="">
                {s.table.caption}
              </h2>
              <DataTable t={s.table} />
            </div>
          )}

          {s.steps && (
            <div className="lp-block">
              <h2 className="h3" data-r="">
                How it works
              </h2>
              <ol className="lp-steps">
                {s.steps.map((x) => (
                  <li key={x.t} data-r="">
                    <b>{x.t}</b>
                    <span>{x.d}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="lp-block">
            <h2 className="h3" data-r="">
              Work we have done
            </h2>
            <ul className="lp-work" data-r="">
              {s.work.map((w) => (
                <li key={w.name}>
                  <b>{w.name}</b> <span>{w.what}</span>
                </li>
              ))}
            </ul>
            <Link to="/work" className="lp-more" data-r="">
              See all our work
            </Link>
          </div>

          <Faq items={s.faq} title="Frequently asked questions" />
          <LinkCards title="Related services" items={s.related.flatMap(serviceCard)} />
          <LinkCards title="Helpful guides" items={s.guides.flatMap(guideCard)} />
        </div>
      </section>
      <CtaSection />
    </>
  );
}

const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function GuideDetailPage() {
  const { slug = "" } = useParams();
  const g = guideBySlug(slug);
  if (!g) return <NotFound />;
  return (
    <>
      <section className="light sect lp">
        <article className="wrap lp-wrap">
          <Crumbs trail={[{ to: "/", label: "Home" }, { to: "/guides", label: "Guides" }, { label: g.label }]} />
          <h1 className="h2 lp-h1" data-r="" data-d=".05">
            {g.h1}
          </h1>
          <p className="lp-meta" data-r="" data-d=".08">
            By the Trex Labs team. Updated <time dateTime={g.updated}>{fmt(g.updated)}</time>, {g.readMins}-minute read.
          </p>
          <Answer text={g.answer} />

          {g.sections.map((sec) => (
            <div className="lp-block" key={sec.h}>
              <h2 className="h3" data-r="">
                {sec.h}
              </h2>
              {sec.p?.map((p) => (
                <p className="lp-p" key={p} data-r="">
                  {p}
                </p>
              ))}
              {sec.list &&
                (sec.numbered ? (
                  <ol className="lp-steps">
                    {sec.list.map((x) => (
                      <li key={x.t} data-r="">
                        <b>{x.t}</b>
                        <span>{x.d}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="lp-items">
                    {sec.list.map((x) => (
                      <li key={x.t} data-r="">
                        <b>{x.t}</b>
                        <span>{x.d}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              {sec.table && <DataTable t={sec.table} />}
            </div>
          ))}

          <Faq items={g.faq} title="Questions" />
          <LinkCards title="How we can help" items={g.services.flatMap(serviceCard)} />
          <Actions topic={g.label} />
        </article>
      </section>
      <CtaSection />
    </>
  );
}

export function ServicesHubPage() {
  return (
    <>
      <section className="light sect lp">
        <div className="wrap lp-wrap">
          <Crumbs trail={[{ to: "/", label: "Home" }, { label: "Services" }]} />
          <h1 className="h2 lp-h1" data-r="" data-d=".05">
            Services for travel, tourism and service businesses
          </h1>
          <Answer text="Trex Labs builds tourism websites, booking engines, AI assistants, mobile apps, salon and spa booking systems and travel SEO for businesses in Sri Lanka, the United Kingdom, Australia and New Zealand. Choose a service to see who it is for, what you get and how it works." />
          <LinkCards title="All services" items={SERVICES_PAGES.map((s) => ({ to: `/services/${s.slug}`, label: s.label, d: s.description }))} />
          <LinkCards title="Also see" items={[{ to: "/tourism-os", label: "Tourism OS", d: "The all-in-one operating system for travel agencies, tour operators, DMCs and hotels." }, { to: "/solutions", label: "All solutions", d: "Everything we build, on one page." }]} />
        </div>
      </section>
      <CtaSection />
    </>
  );
}

export function GuidesHubPage() {
  return (
    <>
      <section className="light sect lp">
        <div className="wrap lp-wrap">
          <Crumbs trail={[{ to: "/", label: "Home" }, { label: "Guides" }]} />
          <h1 className="h2 lp-h1" data-r="" data-d=".05">
            Guides for Sri Lanka travel businesses
          </h1>
          <Answer text="Practical, plain-English guides for Sri Lankan tour operators, DMCs, hotels and travel agencies: getting more direct bookings, what a tourism website needs, choosing between a booking engine, WhatsApp and OTAs, and hiring the right web company." />
          <LinkCards title="All guides" items={GUIDES.map((g) => ({ to: `/guides/${g.slug}`, label: g.h1, d: g.description }))} />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
