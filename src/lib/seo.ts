/**
 * Search and AI-answer metadata for every page: title, description, canonical, social tags and structured data.
 *
 * One source of truth, used twice:
 *  - at build time, scripts/prerender.mjs bakes it into each page's static HTML (what Google and AI crawlers read);
 *  - in the browser, applyRouteSeo() keeps the tags right as visitors move between pages.
 */
import { CONTACT } from "../data/company";
import { GUIDES, SERVICES_PAGES, guideBySlug, serviceBySlug, type QA } from "../data/seoPages";

export const SITE = "https://trexlabs.net";
const ORG = `${SITE}/#organization`;
const OG_IMAGE = `${SITE}/img/og.png`;

export type RouteMeta = {
  title: string;
  description: string;
  label?: string;
  /** For pages one level down (/services/..., /guides/...): the section they sit in, for breadcrumbs. */
  parent?: { name: string; path: string };
};

export const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: "Trex Labs · Tourism Websites, AI & Tourism OS for Sri Lanka Travel Businesses",
    description:
      "Trex Labs builds tourism websites, booking systems, AI assistants and Tourism OS for Sri Lankan tour operators, DMCs, hotels and travel agencies — more inquiries, more direct bookings. 8+ years in tech, clients in Sri Lanka, the UK, Australia and New Zealand.",
  },
  "/tourism-os": {
    label: "Tourism OS",
    title: "Tourism OS · All-in-one Software for Travel Agencies, Tour Operators & DMCs · Trex Labs",
    description:
      "Tourism OS puts every guest inquiry from WhatsApp, email, web chat, Facebook and Instagram in one inbox, drafts quotes with AI, builds itineraries in minutes and runs bookings and operations. Book a free demo, with no obligation.",
  },
  "/solutions": {
    label: "Solutions",
    title: "Tourism Websites, Booking Systems, AI & Salon Solutions · Trex Labs Sri Lanka",
    description:
      "Websites and booking engines, mobile apps, AI assistants and call agents, salon and spa booking, business systems, digital marketing, and growth and sales support — built in-house in Sri Lanka for more inquiries and direct bookings. Free quotes.",
  },
  "/work": {
    label: "Work",
    title: "Our Work · Tourism Websites & Apps Built by Trex Labs",
    description:
      "Tourism websites, booking platforms, mobile apps and AI products built by Trex Labs for Ceylon Loop, Fast Track Travels, Roll Trips Tours, Ayurveda Seth Arana, Salon Manali, FixNow and more. Watch and read real client reviews.",
  },
  "/about": {
    label: "About",
    title: "About Trex Labs · 8+ Years in Technology, from Sri Lanka",
    description:
      "Trex Labs (Pvt) Ltd (Reg. PV 00336526) is a technology company in Nugegoda, Sri Lanka, building technology since 2018, with a focus on travel and tourism. In-house engineering, AI, design, marketing and delivery teams. Every project ships with a signed warranty certificate.",
  },
  "/contact": {
    label: "Contact",
    title: "Get a Free Quote · Contact Trex Labs",
    description:
      "Get a free, no-obligation quote within one working day, or call us for a free, no-obligation chat. WhatsApp +94 77 459 7060 · +94 11 491 7060 · info@trexlabs.net · Nugegoda, Sri Lanka.",
  },
  "/design-system": {
    label: "Design system",
    title: "Design System · Trex Labs",
    description: "The Trex Labs design system: colours, type, components and motion used across the site and products.",
  },
  "/privacy": {
    label: "Privacy",
    title: "Privacy & Cookies · Trex Labs",
    description: "How Trex Labs (Pvt) Ltd handles information from this website: quote requests, WhatsApp, your country, cookies and analytics, and your choices.",
  },
};

// Service pages, guides and their index pages (content in src/data/seoPages.ts).
ROUTE_META["/services"] = {
  label: "Services",
  title: "Services for Travel & Tourism Businesses · Trex Labs Sri Lanka",
  description:
    "Tourism websites, booking engines, AI and WhatsApp assistants, mobile apps, salon booking and travel SEO, from Trex Labs in Sri Lanka.",
};
ROUTE_META["/guides"] = {
  label: "Guides",
  title: "Guides for Sri Lanka Travel Businesses · Trex Labs",
  description:
    "Plain-English guides for Sri Lankan tour operators and hotels: direct bookings, website checklist, booking tools and choosing a web company.",
};
for (const sp of SERVICES_PAGES)
  ROUTE_META[`/services/${sp.slug}`] = { label: sp.label, title: sp.title, description: sp.description, parent: { name: "Services", path: "/services" } };
for (const g of GUIDES)
  ROUTE_META[`/guides/${g.slug}`] = { label: g.label, title: g.title, description: g.description, parent: { name: "Guides", path: "/guides" } };

const NOT_FOUND: RouteMeta = {
  title: "Page not found · Trex Labs",
  description: "This page does not exist. Try Tourism OS, solutions, work or contact on trexlabs.net.",
};

const canonicalOf = (path: string) => SITE + (path === "/" ? "/" : path.replace(/\/$/, ""));

/** The organisation and website, on every page: who Trex Labs is, for search and AI engines. */
function orgGraph(): object[] {
  return [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG,
      name: "Trex Labs",
      legalName: "Trex Labs (Pvt) Ltd",
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", url: `${SITE}/img/logo-on-dark.png` },
      image: OG_IMAGE,
      email: CONTACT.email,
      telephone: CONTACT.phone,
      foundingDate: String(CONTACT.since),
      foundingLocation: { "@type": "Place", name: "Nugegoda, Sri Lanka" },
      identifier: { "@type": "PropertyValue", propertyID: "Company registration (Sri Lanka)", value: CONTACT.regNo },
      slogan: "The digital engine of travel",
      description:
        "Trex Labs (Pvt) Ltd is a Sri Lankan technology company, founded in 2018, that builds tourism websites, booking systems, AI assistants, mobile apps, salon booking solutions, digital marketing and Tourism OS for tour operators, DMCs, hotels and travel agencies.",
      address: { "@type": "PostalAddress", addressLocality: "Nugegoda", addressRegion: "Western Province", addressCountry: "LK" },
      geo: { "@type": "GeoCoordinates", latitude: 6.8687021, longitude: 79.8890725 },
      hasMap: "https://maps.app.goo.gl/gQm3uo1D5KaczjJQ7",
      contactPoint: [
        { "@type": "ContactPoint", telephone: CONTACT.phone, contactType: "sales", email: CONTACT.email, areaServed: ["LK", "GB", "AU", "NZ"], availableLanguage: ["en", "si"] },
        { "@type": "ContactPoint", telephone: CONTACT.mobile, contactType: "customer support", areaServed: ["LK", "GB", "AU", "NZ"], availableLanguage: ["en", "si"] },
      ],
      areaServed: ["Sri Lanka", "United Kingdom", "Australia", "New Zealand"].map((name) => ({ "@type": "Country", name })),
      knowsAbout: [
        "Tourism website development",
        "Travel booking engines",
        "Inbound tourism marketing in Sri Lanka",
        "AI chatbots and AI call agents",
        "Travel agency software",
        "Salon and spa booking systems",
        "Flutter and React Native apps",
        "Search engine optimisation for travel",
        "AI search optimisation (GEO and AEO)",
        "Growth strategy and sales for tourism businesses",
      ],
      sameAs: CONTACT.socials.filter((x) => x.href).map((x) => x.href),
      makesOffer: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: s.url } })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Trex Labs",
      description: "Tourism websites, AI, apps, marketing and Tourism OS for travel businesses.",
      publisher: { "@id": ORG },
      inLanguage: "en",
    },
  ];
}

const SERVICES = [
  { name: "Tourism websites", type: "Web development", url: `${SITE}/services/tourism-website-development-sri-lanka` },
  { name: "Hotel and tour booking engines", type: "Booking engine development", url: `${SITE}/services/hotel-tour-booking-engine-sri-lanka` },
  { name: "Tourism OS — travel agency operating system", type: "Travel agency software", url: `${SITE}/tourism-os` },
  { name: "AI assistants, chatbots and AI call agents", type: "Artificial intelligence development", url: `${SITE}/services/ai-chatbot-whatsapp-hotels-tour-operators` },
  { name: "Mobile apps (Flutter and React Native)", type: "Mobile app development", url: `${SITE}/services/mobile-app-development-sri-lanka` },
  { name: "Salon and spa booking websites and apps", type: "Booking software", url: `${SITE}/services/salon-spa-booking-system-sri-lanka` },
  { name: "Travel SEO, AI search optimisation and digital marketing", type: "Digital marketing", url: `${SITE}/services/travel-seo-digital-marketing-sri-lanka` },
  { name: "Business systems, ERP, CRM and integrations", type: "Custom software development", url: `${SITE}/solutions` },
  { name: "Growth strategy and sales execution for travel businesses", type: "Business consulting", url: `${SITE}/solutions#growth` },
];

/** What each page is, for search and AI engines. Everything here is also visible on the page itself. */
function pageGraph(path: string, meta: RouteMeta, canonical: string): object[] {
  const g: object[] = [];
  const page = {
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: meta.title,
    description: meta.description,
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": ORG },
    inLanguage: "en",
    primaryImageOfPage: OG_IMAGE,
  };
  const typeOf: Record<string, string> = { "/about": "AboutPage", "/contact": "ContactPage", "/work": "CollectionPage", "/services": "CollectionPage", "/guides": "CollectionPage" };
  g.push({ "@type": typeOf[path] ?? "WebPage", ...page });

  if (meta.label) {
    const trail = [{ name: "Home", item: `${SITE}/` }];
    if (meta.parent) trail.push({ name: meta.parent.name, item: SITE + meta.parent.path });
    trail.push({ name: meta.label, item: canonical });
    g.push({ "@type": "BreadcrumbList", itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, ...t })) });
  }
  const faqLd = (items: QA[]) => ({
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  });
  const sp = path.startsWith("/services/") ? serviceBySlug(path.slice(10)) : undefined;
  if (sp) {
    g.push({
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: sp.h1,
      serviceType: sp.serviceType,
      description: sp.answer,
      url: canonical,
      provider: { "@id": ORG },
      areaServed: ["Sri Lanka", "United Kingdom", "Australia", "New Zealand"].map((name) => ({ "@type": "Country", name })),
      audience: { "@type": "BusinessAudience", audienceType: sp.forWho.join("; ") },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${sp.label}: what you get`,
        itemListElement: sp.gets.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.t, description: x.d } })),
      },
    });
    g.push(faqLd(sp.faq));
  }
  const gd = path.startsWith("/guides/") ? guideBySlug(path.slice(8)) : undefined;
  if (gd) {
    g.push({
      "@type": "Article",
      "@id": `${canonical}#article`,
      headline: gd.h1,
      description: gd.description,
      abstract: gd.answer,
      datePublished: gd.published,
      dateModified: gd.updated,
      inLanguage: "en",
      mainEntityOfPage: { "@id": `${canonical}#webpage` },
      image: OG_IMAGE,
      author: { "@type": "Organization", "@id": ORG, name: "Trex Labs" },
      publisher: { "@id": ORG },
      about: ["Sri Lanka tourism", "Travel business marketing", "Direct bookings"],
      timeRequired: `PT${gd.readMins}M`,
    });
    g.push(faqLd(gd.faq));
  }
  if (path === "/services" || path === "/guides") {
    const list = path === "/services" ? SERVICES_PAGES.map((x) => ({ n: x.h1, u: `${SITE}/services/${x.slug}` })) : GUIDES.map((x) => ({ n: x.h1, u: `${SITE}/guides/${x.slug}` }));
    g.push({ "@type": "ItemList", name: meta.label, itemListElement: list.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.n, url: x.u })) });
  }
  if (path === "/") {
    g.push({
      "@type": "VideoObject",
      name: "Tourism websites for Sri Lanka: turn foreign tourists into direct bookings",
      description:
        "How a modern tourism website puts Sri Lankan hotels, tour operators and travel agencies in front of foreign tourists, and turns their visit into WhatsApp inquiries and direct bookings.",
      thumbnailUrl: `${SITE}/video/tourism-websites-poster.webp`,
      contentUrl: `${SITE}/video/tourism-websites.mp4`,
      uploadDate: "2026-12-18",
      duration: "PT1M35S",
      inLanguage: "si",
      publisher: { "@id": ORG },
    });
  }
  if (path === "/solutions") {
    g.push({
      "@type": "ItemList",
      name: "Trex Labs services",
      itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Service", name: s.name, serviceType: s.type, url: s.url, provider: { "@id": ORG }, areaServed: ["LK", "GB", "AU", "NZ"] },
      })),
    });
  }
  if (path === "/tourism-os") {
    g.push({
      "@type": "SoftwareApplication",
      name: "Tourism OS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${SITE}/tourism-os`,
      description: meta.description,
      featureList: "Shared guest inbox, AI auto-reply and quote drafting, itinerary builder, quotes and bookings pipeline, driver/guide/hotel operations, analytics dashboards",
      publisher: { "@id": ORG },
    });
  }
  return g;
}

export type RouteHead = { title: string; description: string; canonical: string; robots: string; jsonLd: object };

/** Everything that goes in <head> for a path. */
export function routeHead(path: string): RouteHead {
  const known = path in ROUTE_META;
  const meta = known ? ROUTE_META[path] : NOT_FOUND;
  const canonical = canonicalOf(known ? path : "/");
  return {
    title: meta.title,
    description: meta.description,
    canonical,
    robots: known ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" : "noindex, follow",
    jsonLd: { "@context": "https://schema.org", "@graph": [...orgGraph(), ...(known ? pageGraph(path, meta, canonical) : [])] },
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The <head> tags for a path, as HTML (used by the prerender step). */
export function headHtml(path: string): string {
  const h = routeHead(path);
  const json = JSON.stringify(h.jsonLd).replace(/</g, "\\u003c");
  return [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<meta name="robots" content="${h.robots}" />`,
    `<link rel="canonical" href="${h.canonical}" />`,
    `<link rel="alternate" hreflang="en" href="${h.canonical}" />`,
    `<link rel="alternate" hreflang="x-default" href="${h.canonical}" />`,
    `<meta property="og:type" content="${path.startsWith("/guides/") && path in ROUTE_META ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="Trex Labs" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Trex Labs — the digital engine of travel" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json" id="route-ld">${json}</script>`,
  ].join("\n    ");
}

/* ---------- Browser: keep the tags right when visitors move between pages ---------- */

function setAttr(selector: string, attr: string, value: string, create: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}
const meta = (key: "name" | "property", k: string, v: string) =>
  setAttr(`meta[${key}="${k}"]`, "content", v, () => {
    const m = document.createElement("meta");
    m.setAttribute(key, k);
    return m;
  });

export function applyRouteSeo(path: string) {
  const h = routeHead(path);
  document.title = h.title;
  meta("name", "description", h.description);
  meta("name", "robots", h.robots);
  meta("property", "og:title", h.title);
  meta("property", "og:description", h.description);
  meta("property", "og:url", h.canonical);
  meta("name", "twitter:title", h.title);
  meta("name", "twitter:description", h.description);
  for (const sel of ['link[rel="canonical"]', 'link[rel="alternate"]']) {
    document.head.querySelectorAll(sel).forEach((l) => l.setAttribute("href", h.canonical));
  }
  setAttr("#route-ld", "type", "application/ld+json", () => {
    const s = document.createElement("script");
    s.id = "route-ld";
    return s;
  });
  const ld = document.getElementById("route-ld");
  if (ld) ld.textContent = JSON.stringify(h.jsonLd);
}
