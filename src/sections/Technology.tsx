import { Split } from "../components/Split";
import type { IconType } from "react-icons";
import { SiPython, SiFastapi, SiReact, SiFlutter, SiShopify, SiWoocommerce, SiPostgresql, SiGooglecloud, SiDigitalocean, SiVercel, SiCloudflare, SiWhatsapp, SiFacebook, SiInstagram } from "react-icons/si";
import { FaAws, FaMicrosoft } from "react-icons/fa";
import { LuBot, LuBrainCircuit, LuScanEye, LuMic, LuSmartphone, LuPenTool, LuPlug, LuCalendarCheck, LuBoxes, LuLayoutDashboard, LuMail, LuMessageCircle, LuPhone } from "react-icons/lu";

import type { Tone } from "../lib/types";

/** One tool: name, real icon, brand colour, optional glyph colour (dark glyphs on light brands). */
type Tool = { n: string; I: IconType; c: string; fg?: string };

const AI: Tool[] = [
  { n: "Python", I: SiPython, c: "#3776AB" },
  { n: "FastAPI", I: SiFastapi, c: "#009688" },
  { n: "LLM apps and agents", I: LuBot, c: "#1A56DB" },
  { n: "Machine learning", I: LuBrainCircuit, c: "#3D7BFF" },
  { n: "Computer vision", I: LuScanEye, c: "#00A2D6" },
  { n: "Voice AI", I: LuMic, c: "#FF6B4A" },
];
const WEB: Tool[] = [
  { n: "React", I: SiReact, c: "#61DAFB", fg: "#062B33" },
  { n: "Flutter", I: SiFlutter, c: "#02569B" },
  { n: "React Native", I: LuSmartphone, c: "#087EA4" },
  { n: "Shopify", I: SiShopify, c: "#5E8E3E" },
  { n: "WooCommerce", I: SiWoocommerce, c: "#96588A" },
  { n: "UI and UX design", I: LuPenTool, c: "#FF6B4A" },
];
const SYS: Tool[] = [
  { n: "PostgreSQL", I: SiPostgresql, c: "#4169E1" },
  { n: "API and system integration", I: LuPlug, c: "#00A2D6" },
  { n: "Booking systems", I: LuCalendarCheck, c: "#1A56DB" },
  { n: "ERP and CRM", I: LuBoxes, c: "#3D7BFF" },
  { n: "Dashboards and analytics", I: LuLayoutDashboard, c: "#0E7C9E" },
];
const CLOUD: Tool[] = [
  { n: "Microsoft Azure", I: FaMicrosoft, c: "#0078D4" },
  { n: "AWS", I: FaAws, c: "#FF9900" },
  { n: "Google Cloud", I: SiGooglecloud, c: "#4285F4" },
  { n: "DigitalOcean", I: SiDigitalocean, c: "#0080FF" },
  { n: "Vercel", I: SiVercel, c: "#1E293B" },
  { n: "Cloudflare", I: SiCloudflare, c: "#F38020" },
];
const CH: Tool[] = [
  { n: "WhatsApp", I: SiWhatsapp, c: "#25D366" },
  { n: "Facebook", I: SiFacebook, c: "#1877F2" },
  { n: "Instagram", I: SiInstagram, c: "#E4405F" },
  { n: "Email", I: LuMail, c: "#1A56DB" },
  { n: "Web chat", I: LuMessageCircle, c: "#00A2D6" },
  { n: "Phone", I: LuPhone, c: "#FF6B4A" },
];

/** The two scrolling rows keep the original order of the tool list. */
const ROW1 = [...AI, ...WEB, ...SYS.slice(0, 3)];
const ROW2 = [...SYS.slice(3), ...CLOUD, ...CH];

const GROUPS: { tag: string; list: Tool[] }[] = [
  { tag: "AI and data", list: AI },
  { tag: "Web and mobile", list: WEB },
  { tag: "Data and systems", list: SYS },
  { tag: "Cloud and hosting", list: CLOUD },
  { tag: "Guest channels", list: CH },
];

function Pill({ t }: { t: Tool }) {
  const Icon = t.I;
  return (
    <span className="tp">
      <b style={{ background: t.c, color: t.fg ?? "#fff" }}>
        <Icon />
      </b>
      {t.n}
    </span>
  );
}

/** "Technology": two scrolling rows of tools and the grouped tech list. */
export function Technology({ tone }: { tone: Tone }) {
  return (
    <section className={`${tone} sect`} id="technology" style={{ overflow: "hidden" }}>
      <div className="wrap">
        <div className="col center mx" style={{ gap: "22px", maxWidth: "820px", alignItems: "center" }}>
          <span className="eyebrow" data-r="">Technology</span>
          <Split as="h2" className="h2">Modern technology, chosen for travel.</Split>
          <p className="lead" data-r="" data-d=".15">
            We pick proven tools that scale with your season, from AI and cloud to the channels your guests already use.
          </p>
        </div>
      </div>
      <div className="tmq" aria-hidden="true">
        <div className="marquee">
          <div className="track">
            {[...ROW1, ...ROW1].map((t, i) => (
              <Pill key={`${t.n}-${i}`} t={t} />
            ))}
          </div>
        </div>
        <div className="marquee rev">
          <div className="track">
            {[...ROW2, ...ROW2].map((t, i) => (
              <Pill key={`${t.n}-${i}`} t={t} />
            ))}
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="tgrid">
          {GROUPS.map((g, i) => (
            <div className="tg" key={g.tag} data-r="" data-d={(i * 0.06).toFixed(2)}>
              <span className="tag">{g.tag}</span>
              <div className="tg-list">
                {g.list.map((t) => (
                  <span className="tb" key={t.n}>
                    <b style={{ background: t.c, color: t.fg ?? "#fff" }}>
                      <t.I />
                    </b>
                    {t.n}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
