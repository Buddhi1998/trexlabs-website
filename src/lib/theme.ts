/** Fired on window after the sections are re-coloured, so globes can switch palette. */
export const THEME_EVENT = "trex:theme";

export type Theme = "dark" | "light";
const KEY = "trex-theme";

/** The saved choice, or the system setting when there is none. index.html runs the same check before first paint. */
export function initialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const saved = savedTheme();
  if (saved) return saved;
  return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function savedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

export function saveTheme(t: Theme) {
  try {
    localStorage.setItem(KEY, t);
  } catch {
    /* storage can be blocked; the switch still works for this visit */
  }
}

/**
 * Re-colours the page's sections for the theme, as the design does:
 * in dark mode, sections alternate dark and a slightly lighter dark ("dark alt");
 * in light mode they alternate white ("light") and pale blue ("mist").
 * Sections that sat next to each other in the same tone in the design keep one tone, so groups stay together.
 * A section with data-fixed keeps its own tone in both modes (the marketing wall).
 */
export function applySectionTones(theme: Theme) {
  let prev: string | null = null;
  let run = -1;
  document.querySelectorAll<HTMLElement>("main>section, footer.foot").forEach((el) => {
    if (el.dataset.orig == null) el.dataset.orig = el.className;
    const orig = el.dataset.orig;
    const tone = orig.match(/\b(dark|light|mist)\b/)?.[1] ?? "";
    const base = orig.replace(/\b(dark|light|mist|alt)\b/g, "").replace(/\s+/g, " ").trim();
    if (el.dataset.fixed) {
      el.className = orig;
      prev = null;
      return;
    }
    if (el.tagName === "FOOTER") {
      // The footer stays dark in both modes (a deep, glowing close to every page).
      el.className = `${base} dark`.trim();
      return;
    }
    if (tone !== prev) {
      run++;
      prev = tone;
    }
    const next = theme === "dark" ? (run % 2 ? "dark alt" : "dark") : run % 2 ? "mist" : "light";
    el.className = `${base} ${next}`.trim();
  });
  window.dispatchEvent(new Event(THEME_EVENT));
}
