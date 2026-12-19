import { useSyncExternalStore } from "react";

/**
 * Visitor's country (region) for light personalisation: the flag in the header, the quote form's country,
 * the first WhatsApp message and the "outside Sri Lanka" note.
 * It is looked up from the visitor's connection (Vercel IP geolocation, /api/geo), with the browser's time zone and
 * language as a fallback, and the visitor can change it from the flag menu
 * or the cookie banner. Stored in localStorage as "trex-region".
 */
export type RegionCode = "LK" | "GB" | "AU" | "NZ" | "INTL";
export type Region = { code: RegionCode; name: string; short: string; flag?: string; tz?: string };

export const REGIONS: Region[] = [
  { code: "LK", name: "Sri Lanka", short: "LK", flag: "flag-lk.png", tz: "Asia/Colombo" },
  { code: "GB", name: "United Kingdom", short: "UK", flag: "flag-gb.png", tz: "Europe/London" },
  { code: "AU", name: "Australia", short: "AU", flag: "flag-au.png", tz: "Australia/Sydney" },
  { code: "NZ", name: "New Zealand", short: "NZ", flag: "flag-nz.png", tz: "Pacific/Auckland" },
  { code: "INTL", name: "Other countries", short: "Global" },
];

const KEY = "trex-region";
const byCode = (c: string | null | undefined) => REGIONS.find((r) => r.code === c);

/** Best guess from time zone first (most reliable), then the browser language's country. */
export function detectRegion(): Region {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Colombo") return byCode("LK")!;
    if (tz === "Europe/London" || tz === "Europe/Belfast" || tz === "Europe/Guernsey" || tz === "Europe/Jersey") return byCode("GB")!;
    if (tz.startsWith("Australia/")) return byCode("AU")!;
    if (tz === "Pacific/Auckland" || tz === "Pacific/Chatham") return byCode("NZ")!;
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const l of langs) {
      const c = (l.split("-")[1] || "").toUpperCase();
      if (c === "LK") return byCode("LK")!;
      if (c === "GB") return byCode("GB")!;
      if (c === "AU") return byCode("AU")!;
      if (c === "NZ") return byCode("NZ")!;
    }
  } catch {
    /* fall through */
  }
  return byCode("INTL")!;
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

const MAP: Record<string, RegionCode> = { LK: "LK", GB: "GB", UK: "GB", AU: "AU", NZ: "NZ" };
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
    const r = byCode(MAP[cc] ?? "INTL");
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
export const inText = (r: Region) => (r.code === "GB" ? "the UK" : r.name);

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
