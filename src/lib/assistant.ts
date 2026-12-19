import { CONTACT } from "../data/company";
import { FAQ } from "../data/faq";

/**
 * The site assistant's answers.
 *
 * Out of the box it answers from this file and the FAQ, right in the browser: no server, no cost, no data sent anywhere.
 * To plug in a real AI model later, set VITE_ASSISTANT_URL in .env to your own endpoint. It receives
 * POST { message, history } and should reply { reply: string }. Keep API keys on that server, never in this site.
 * If the endpoint fails, the assistant falls back to the answers below.
 */

export type Action = { label: string; to?: string; href?: string };
export type Reply = { text: string; actions?: Action[] };
export type Turn = { from: "bot" | "user"; text: string; actions?: Action[] };

const YEARS = new Date().getFullYear() - CONTACT.since;
const wa = (msg: string) => `${CONTACT.whatsappUrl}?text=${encodeURIComponent(msg)}`;

const QUOTE: Action = { label: "Get a free quote", to: "/contact#quote" };
const CALL: Action = { label: "Call us", href: CONTACT.callHref };

type Intent = { keys: RegExp; reply: () => Reply };

const INTENTS: Intent[] = [
  {
    keys: /\b(price|prices|pricing|cost|costs|how much|budget|quote|quotes|quotation|rates?|charges?|fees?|afford)\b/,
    reply: () => ({
      text: "Every project is priced for what you need, so the quickest way is a free quote: tell us your goal and you’ll get a clear scope, price and launch date within one working day. No obligation.",
      actions: [QUOTE, CALL],
    }),
  },
  {
    keys: /(how long (does|will|would|to|is)|timeline|deadline|when can|time to build|\bweeks?\b|\bdays?\b)/,
    reply: () => ({
      text: "It depends on the scope. Your free quote includes a launch date, agreed in writing before we start, and you get regular updates all the way there.",
      actions: [QUOTE, CALL],
    }),
  },
  {
    keys: /(tourism ?os|inbox|itinerar|crm for travel|travel software|demo|operating system)/,
    reply: () => ({
      text: "Tourism OS puts every guest inquiry from WhatsApp, email, web chat, Facebook and Instagram in one inbox. AI drafts replies and quotes, you build itineraries in minutes, and bookings, drivers and hotels run from one place. More inquiries answered, more of them booked.",
      actions: [{ label: "See Tourism OS", to: "/tourism-os" }, { label: "Book a demo", to: "/tourism-os#demo" }],
    }),
  },
  {
    keys: /\b(salons?|spas?|beauty|barber\w*|hair\w*|nails?|stylists?|appointments?)\b/,
    reply: () => ({
      text: "Yes, we build booking websites and apps for salons, spas and beauty studios: online appointments 24/7, service menus, staff calendars, WhatsApp reminders and offers that bring clients back. We built Salon Manali’s website and app.",
      actions: [{ label: "Salon solutions", to: "/solutions#salon" }, { label: "Get a salon quote", to: "/contact?service=Salon%20solution#quote" }],
    }),
  },
  {
    keys: /(\bai\b|chat ?bot|assistant|gpt|llm|voice agent|call agent|automation|automate)/,
    reply: () => ({
      text: "We build AI assistants that answer guests 24/7 on your website and WhatsApp, AI call agents that take bookings, and private assistants trained on your own documents. Our products include StayGenie, ConciergeCall, TalkForge Studio and AskCore.",
      actions: [{ label: "AI solutions", to: "/solutions#ai" }, { label: "Get an AI quote", to: "/contact?service=AI#quote" }],
    }),
  },
  {
    keys: /(web ?site|web ?page|landing|booking engine|e-?commerce|shopify|woocommerce|seo site)/,
    reply: () => ({
      text: "We build websites that turn visitors into inquiries and bookings: tour, hotel and transfer sites with instant pricing, multi-language pages and one-tap WhatsApp booking. Also e-commerce and web apps.",
      actions: [{ label: "See our work", to: "/work" }, QUOTE],
    }),
  },
  {
    keys: /\b(apps?|mobile|android|ios|iphone|flutter|react native)\b/,
    reply: () => ({
      text: "We build iOS and Android apps in Flutter and React Native: booking apps for guests, apps for drivers and guides, and apps for salons and retail.",
      actions: [{ label: "Mobile apps", to: "/solutions" }, QUOTE],
    }),
  },
  {
    keys: /\b(grow|growth|strategy|sales|sell more|more bookings|conversion|funnel|pipeline|leads? (to|into) bookings?|partners?|b2b)\b/,
    reply: () => ({
      text: "We also help with growth and sales: a plan for which markets and channels to target, packages and pricing, a sales pipeline that tracks every lead to a booking, and follow-ups and agent partnerships.",
      actions: [{ label: "Growth & sales", to: "/solutions#growth" }, { label: "Talk about growth", to: "/contact?service=Growth%20%26%20sales#quote" }],
    }),
  },
  {
    keys: /\b(marketing|market|ads|advert\w*|facebook|instagram|social|leads?|campaigns?|google ads|seo)\b/,
    reply: () => ({
      text: "Our marketing team runs Facebook and Instagram campaigns, SEO, WhatsApp and email marketing, and creative for travel brands, focused on one thing: more inquiries and bookings.",
      actions: [{ label: "Marketing", to: "/solutions#marketing" }, QUOTE],
    }),
  },
  {
    keys: /(warrant|guarantee|support|maintenance|bug|after.?sales|fix)/,
    reply: () => ({
      text: "Every project comes with a signed warranty certificate at handover, covering bug fixes, security updates and support as agreed with you. It is part of your signed project agreement, so it is a legally binding commitment from a registered company. Scope, price and launch date are confirmed in writing before we start, and the first chat never obliges you to buy.",
      actions: [{ label: "How we work", to: "/about#process" }, QUOTE],
    }),
  },
  {
    keys: /(experience|years|how long have|since when|qualif|certif|your team|the team|who are you|expert|trust|legit|registered|reliable)/,
    reply: () => ({
      text: `Trex Labs has been building for travel brands since ${CONTACT.since}, that’s ${YEARS}+ years. Our in-house specialists cover engineering, AI, design, marketing and delivery, and we’re a registered company in Sri Lanka (${CONTACT.regNo}) with 287+ clients in 4 countries.`,
      actions: [{ label: "Meet the team", to: "/about#team" }, { label: "Client reviews", to: "/#reviews" }],
    }),
  },
  {
    keys: /\b(reviews?|testimonials?|clients?|customers?|portfolio|examples?|case stud\w*|your work|past work|projects?)\b/,
    reply: () => ({
      text: "We work with 287+ clients, including Ceylon Loop, Fast Track Travels, HeyDay Tours, Ayurveda Seth Arana, Salon Manali and FixNow in New Zealand. You can read and watch their reviews, and see the work itself.",
      actions: [{ label: "See our work", to: "/work" }, { label: "Read reviews", to: "/#reviews" }],
    }),
  },
  {
    keys: /\b(where|located|location|country|countries|uk|united kingdom|australia|new zealand|sri lanka|office|time ?zones?)\b/,
    reply: () => ({
      text: "Our office is in Nugegoda, Sri Lanka, and we work with clients in Sri Lanka, the UK, Australia and New Zealand. Everything is delivered remotely, and we reply fast in every time zone.",
      actions: [{ label: "Contact", to: "/contact" }],
    }),
  },
  {
    keys: /(contact|call|phone|whats ?app|email|talk|human|person|someone|agent|speak)/,
    reply: () => ({
      text: `Happy to connect you with the team. WhatsApp ${CONTACT.mobile}, call ${CONTACT.phone} or email ${CONTACT.email}. Or ask for a free quote, with no obligation.`,
      actions: [CALL, { label: "Email us", href: `mailto:${CONTACT.email}` }],
    }),
  },
  {
    keys: /\b(hi|hello|hey|good (morning|afternoon|evening)|ayubowan)\b/,
    reply: () => ({
      text: "Hi! I can tell you about our services, prices, the warranty, or help you get a free quote. What are you working on?",
      actions: [QUOTE, { label: "Tourism OS", to: "/tourism-os" }],
    }),
  },
];

const STOP = new Set(["what", "which", "with", "your", "does", "have", "that", "this", "from", "they", "there", "about", "would", "could", "should", "will", "make", "want", "need", "into", "also", "more", "trex", "labs", "when", "where", "much", "many", "some", "than", "then", "them", "were", "been", "being", "here", "just", "like", "only", "over", "such", "very"]);
const words = (s: string) => (s.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter((w) => !STOP.has(w)).map((w) => w.replace(/(ing|ers|er|es|s)$/, ""));

/** Best FAQ answer by shared words, for questions the intents above don't catch. */
function fromFaq(q: string): Reply | null {
  const qs = new Set(words(q));
  let best = 0;
  let hit: (typeof FAQ)[number] | null = null;
  for (const f of FAQ) {
    const score = words(f.q).filter((w) => qs.has(w)).length * 2 + words(f.a).filter((w) => qs.has(w)).length * 0.25;
    if (score > best) {
      best = score;
      hit = f;
    }
  }
  return hit && best >= 2 ? { text: hit.a, actions: [QUOTE] } : null;
}

export function localReply(message: string): Reply {
  const q = message.toLowerCase();
  for (const it of INTENTS) if (it.keys.test(q)) return it.reply();
  return (
    fromFaq(message) ?? {
      text: "Good question. I’ll pass that to the team so a real person can answer. Tap below to send it on WhatsApp, or ask for a free quote.",
      actions: [{ label: "Ask on WhatsApp", href: wa(`Hi Trex Labs, ${message}`) }, QUOTE],
    }
  );
}

const ENDPOINT = import.meta.env.VITE_ASSISTANT_URL as string | undefined;

/** Uses your AI endpoint when one is set, otherwise (or if it fails) the built-in answers. */
export async function getReply(message: string, history: Turn[]): Promise<Reply> {
  if (ENDPOINT) {
    try {
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history: history.map(({ from, text }) => ({ from, text })) }),
      });
      if (r.ok) {
        const data = (await r.json()) as { reply?: unknown };
        if (typeof data.reply === "string" && data.reply.trim()) return { text: data.reply.trim(), actions: [QUOTE] };
      }
    } catch {
      /* fall back to the built-in answers */
    }
  }
  return localReply(message);
}

export const STARTERS = ["How much does a website cost?", "What is Tourism OS?", "Do you build salon booking apps?", "Is there a warranty?"];
