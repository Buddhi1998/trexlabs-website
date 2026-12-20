import { CLIENTS, CLIENTS_MORE, type Client } from "../data/clients";
import { asset, srcSet } from "../lib/asset";

function Plate({ c, eager }: { c: Client; eager?: boolean }) {
  return (
    <span className={"cl-plate" + (c.plate ? " brand" : "")} style={c.plate ? { background: c.plate } : undefined} title={c.name}>
      <img src={asset(`clients/${c.logo}`)} srcSet={srcSet(`clients/${c.logo}`)} sizes="(max-width: 560px) 34vw, 172px" alt={c.name} loading={eager ? undefined : "lazy"} decoding="async" draggable="false" />
    </span>
  );
}

/** One row, written twice so the loop is seamless; the copy is hidden from screen readers. */
function Row({ items, reverse }: { items: Client[]; reverse?: boolean }) {
  return (
    <div className={"cl-row" + (reverse ? " rev" : "")}>
      <div className="cl-track">
        {[0, 1].map((k) => (
          <div className="cl-set" key={k} aria-hidden={k === 1 || undefined}>
            {items.map((c) => (
              <Plate c={c} key={c.name} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * "Trusted by": real client logos in moving rows.
 * `travelOnly` shows just the tour and travel brands in one row (used on the Tourism OS page).
 */
export function ClientLogos({ travelOnly, tone = "dark" }: { travelOnly?: boolean; tone?: "dark" | "light" | "mist" }) {
  const list = travelOnly ? CLIENTS.filter((c) => c.travel) : CLIENTS;
  const travel = list.filter((c) => c.travel);
  const rest = list.filter((c) => !c.travel);
  // Row 1: first half of the travel brands. Row 2: the rest of the travel brands, then the other businesses.
  const cut = Math.ceil(list.length / 2);
  const ordered = [...travel, ...rest];
  return (
    <section className={tone + " cl-sect"} aria-label="Trusted by travel brands">
      <div className="wrap cl-head">
        <span className="small cl-k">{travelOnly ? "Trusted by Sri Lankan tour operators" : "Trusted by travel brands and growing businesses"}</span>
        <span className="small cl-stats">
          <b>287+</b> clients · <b>4</b> countries · <b>8+</b> years
        </span>
      </div>
      <ul className="sr-only">
        {list.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>
      <div className="cl-rows" aria-hidden="true">
        {travelOnly ? (
          <Row items={list} />
        ) : (
          <>
            <Row items={ordered.slice(0, cut)} />
            <Row items={ordered.slice(cut)} reverse />
          </>
        )}
      </div>
    </section>
  );
}

/** Work page: every client logo in a calm grid, with what each business does. */
export function ClientWall() {
  return (
    <section className="mist sect cw-sect" id="clients">
      <div className="wrap">
        <div className="col cw-head">
          <span className="eyebrow" data-r="">Our clients</span>
          <h2 className="h2" data-r="" data-d=".1">
            Brands that <span className="grad">grow with us.</span>
          </h2>
          <p className="lead" data-r="" data-d=".2">
            Tour operators, travel agencies and wellness retreats across Sri Lanka, plus the local businesses that trust the same team.
          </p>
        </div>
        <ul className="cw-grid">
          {CLIENTS.map((c, i) => (
            <li key={c.name} className="cw-card" data-r="" data-d={String(Math.min(i, 8) * 0.04)}>
              <Plate c={c} />
              <span className="cw-meta">
                <b>{c.name}</b>
                <span>{c.kind}</span>
              </span>
            </li>
          ))}
        </ul>
        {CLIENTS_MORE.length > 0 && (
          <p className="small cw-more">
            Also working with {CLIENTS_MORE.slice(0, -1).join(", ")} and {CLIENTS_MORE[CLIENTS_MORE.length - 1]}.
          </p>
        )}
      </div>
    </section>
  );
}
