import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { SiWhatsapp } from "react-icons/si";
import { CONTACT } from "../data/company";
import { inText, useRegion } from "../lib/region";

/** The first message is about the page the visitor is on, so the team knows what they were reading. */
const TOPIC: Record<string, string> = {
  "/tourism-os": "Tourism OS",
  "/solutions": "your solutions",
  "/work": "a website like the ones in your work",
  "/about": "working with Trex Labs",
  "/contact": "a quote for my business",
};
export const pageMessage = (path: string) => {
  const t = TOPIC[path.replace(/\/$/, "") || "/"];
  return t ? `Hi Trex Labs, I'd like to know more about ${t}.` : undefined;
};

/** WhatsApp icon in the brand green, for buttons and links. */
export function WaIcon({ size = 18 }: { size?: number }) {
  return <SiWhatsapp aria-hidden="true" size={size} />;
}

/**
 * Floating "Chat on WhatsApp" button, stacked above the Trex AI button.
 * Once per visit, on larger screens, a small greeting appears beside it for a few seconds.
 */
export function WhatsAppButton() {
  const { pathname } = useLocation();
  const region = useRegion();
  const base = pageMessage(pathname) ?? "Hi Trex Labs, I found you on your website and I'd like to talk about my business.";
  const msg = region && region.code !== "INTL" ? `${base} I'm based in ${inText(region)}.` : base;
  const [hello, setHello] = useState(false);

  useEffect(() => {
    let shown = false;
    try {
      shown = sessionStorage.getItem("trex-wa-hello") === "1";
    } catch {
      /* storage blocked: just show it */
    }
    if (shown || !window.matchMedia("(min-width:900px)").matches) return;
    const show = window.setTimeout(() => {
      setHello(true);
      try {
        sessionStorage.setItem("trex-wa-hello", "1");
      } catch {
        /* ignore */
      }
    }, 14000);
    return () => window.clearTimeout(show);
  }, []);

  useEffect(() => {
    if (!hello) return;
    const hide = window.setTimeout(() => setHello(false), 9000);
    return () => window.clearTimeout(hide);
  }, [hello]);

  return (
    <div className="wa-dock">
      {hello && (
        <div className="wa-hello" role="status">
          <button type="button" className="wa-hello-x" aria-label="Close" onClick={() => setHello(false)}>
            ×
          </button>
          <b>Questions about your website?</b>
          <span>Chat with our team on WhatsApp. We usually reply within minutes.</span>
        </div>
      )}
      <a
        className="wa-fab"
        href={CONTACT.whatsappChat(msg)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Trex Labs on WhatsApp, ${CONTACT.mobile}`}
        onClick={() => setHello(false)}
      >
        <WaIcon size={28} />
        <span className="wa-tip" aria-hidden="true">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
