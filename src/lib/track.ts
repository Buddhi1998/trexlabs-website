/**
 * Google Analytics events for the actions that matter: quote requests, WhatsApp, phone and email taps.
 * They only reach Google when the visitor accepted analytics ("Accept all"), because window.gtag exists only
 * then (see /js/boot-head.js). Mark the matching events as key events in GA4 (Admin > Events).
 */
type Gtag = (...args: unknown[]) => void;

export function track(event: string, params: Record<string, string | number> = {}) {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof g === "function") g("event", event, { page_path: location.pathname, ...params });
}

/** One listener for every contact link on every page: WhatsApp, phone and email. */
export function trackContactClicks() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.getAttribute("href") || "";
    const where = a.closest("header, footer, .wa-dock, .hero, section")?.className.split(" ")[0] || "page";
    if (/wa\.me|whatsapp\.com/.test(href)) track("whatsapp_click", { link_location: where });
    else if (href.startsWith("tel:")) track("phone_call_click", { link_location: where });
    else if (href.startsWith("mailto:")) track("email_click", { link_location: where });
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
