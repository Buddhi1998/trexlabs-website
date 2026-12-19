import { useSyncExternalStore } from "react";

/**
 * Visitor's country (region) for light personalisation: the flag in the header, the quote form's country,
 * the first WhatsApp message and the "outside Sri Lanka" note.
 * It is looked up from the visitor's connection (Vercel IP geolocation, /api/geo), with the browser's time zone and
 * language as a fallback, and the visitor can change it from the flag menu
 * or the cookie banner. Stored in localStorage as "trex-region".
 */
/** An ISO 3166 country code ("LK", "US" ...) or "INTL" when we don't know. */
export type RegionCode = string;
export type Region = { code: RegionCode; name: string; short: string; market: boolean };

/** Every country, by ISO 3166-1 alpha-2 code. Names come from the browser in English. */
const CODES =
  "AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(" ");

const KEY = "trex-region";

/** Our four markets: shown first, and in the footer. */
const MARKET_CODES = ["LK", "GB", "AU", "NZ"];
const SHORT: Record<string, string> = { GB: "UK", US: "USA", AE: "UAE" };
const NAME_FIX: Record<string, string> = { XK: "Kosovo", HK: "Hong Kong", MO: "Macau", PS: "Palestine" };

let names: Intl.DisplayNames | null = null;
function nameOf(code: string) {
  if (NAME_FIX[code]) return NAME_FIX[code];
  try {
    names ??= new Intl.DisplayNames(["en"], { type: "region" });
    return names.of(code) || code;
  } catch {
    return code;
  }
}

const make = (code: string): Region =>
  code === "INTL"
    ? { code, name: "Other countries", short: "Global", market: false }
    : { code, name: nameOf(code), short: SHORT[code] ?? code, market: MARKET_CODES.includes(code) };

/** Our markets (for the footer chips and the top of the country list). */
export const REGIONS: Region[] = MARKET_CODES.map(make);

let all: Region[] | null = null;
/** Every country, A to Z. */
export function allCountries(): Region[] {
  all ??= CODES.map(make).sort((x, y) => x.name.localeCompare(y.name, "en"));
  return all;
}

const byCode = (c: string | null | undefined): Region | undefined => {
  if (!c) return undefined;
  const u = c.toUpperCase() === "UK" ? "GB" : c.toUpperCase();
  return u === "INTL" || CODES.includes(u) ? make(u) : undefined;
};

/** Best guess from time zone first (most reliable), then the browser language's country. */
export function detectRegion(): Region {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Colombo") return make("LK");
    if (tz === "Europe/London" || tz === "Europe/Belfast" || tz === "Europe/Guernsey" || tz === "Europe/Jersey") return make("GB");
    if (tz.startsWith("Australia/")) return make("AU");
    if (tz === "Pacific/Auckland" || tz === "Pacific/Chatham") return make("NZ");
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const l of langs) {
      const r = byCode(l.split("-")[1] || "");
      if (r) return r;
    }
  } catch {
    /* fall through */
  }
  return make("INTL");
}

let current: Region | null = null;
const subs = new Set<() => void>();

function load(): Region {
  if (current) return current;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    /* storage blocked */
  }
  current = byCode(saved) ?? detectRegion();
  if (!saved) lookUpCountry();
  return current;
}

let asked = false;
/**
 * Asks the site's /api/geo endpoint (Vercel IP geolocation) for the visitor's country, once per visit.
 * It refines the time-zone guess (e.g. a UK traveller whose laptop is still on Sri Lanka time).
 * If the endpoint isn't there (local preview, other hosting) the time-zone guess simply stays.
 */
function lookUpCountry() {
  if (asked || typeof window === "undefined") return;
  asked = true;
  // The endpoint exists only on the Vercel deployment (trexlabs.net or *.vercel.app).
  const h = location.hostname;
  if (!(h === "trexlabs.net" || h.endsWith(".trexlabs.net") || h.endsWith(".vercel.app"))) return;
  const apply = (cc: string) => {
    if (!cc || regionChosen()) return;
    const r = byCode(cc) ?? make("INTL");
    if (r && r.code !== current?.code) {
      current = r;
      subs.forEach((f) => f());
    }
  };
  try {
    const cached = sessionStorage.getItem("trex-geo");
    if (cached !== null) return apply(cached);
  } catch {
    /* ignore */
  }
  fetch("/api/geo", { headers: { accept: "application/json" } })
    .then((r) => (r.ok && (r.headers.get("content-type") || "").includes("json") ? r.json() : null))
    .then((j: { country?: string } | null) => {
      const cc = (j?.country || "").toUpperCase();
      if (!/^[A-Z]{2}$/.test(cc)) return;
      try {
        sessionStorage.setItem("trex-geo", cc);
      } catch {
        /* ignore */
      }
      apply(cc);
    })
    .catch(() => {
      /* keep the time-zone guess */
    });
}

/** The country as it reads in a sentence: "the UK", "Australia". */
const THE: Record<string, string> = { GB: "the UK", US: "the USA", AE: "the UAE", NL: "the Netherlands", PH: "the Philippines", MV: "the Maldives", BS: "the Bahamas", DO: "the Dominican Republic", CZ: "Czechia", GM: "the Gambia" };
export const inText = (r: Region) => THE[r.code] ?? r.name;

/** True once the visitor picked a region themselves (not just our guess). */
export function regionChosen() {
  try {
    return !!localStorage.getItem(KEY);
  } catch {
    return false;
  }
}

export function setRegion(code: RegionCode) {
  const r = byCode(code);
  if (!r) return;
  current = r;
  try {
    localStorage.setItem(KEY, code);
  } catch {
    /* storage blocked: keep for this visit */
  }
  subs.forEach((f) => f());
}

const subscribe = (f: () => void) => {
  subs.add(f);
  return () => subs.delete(f);
};

/** The visitor's region, or null while the page is being prebuilt/hydrated (so server and browser match). */
export function useRegion(): Region | null {
  return useSyncExternalStore(subscribe, load, () => null);
}
