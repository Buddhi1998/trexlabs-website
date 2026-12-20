import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { asset } from "../lib/asset";
import { useSiteMotion } from "../lib/useSiteMotion";
import { applyRouteSeo } from "../lib/seo";
import { CONTACT, NAV } from "../data/company";
import { Assistant } from "./Assistant";
import { Snow } from "./Snow";
import { trackContactClicks } from "../lib/track";
import { WhatsAppButton, WaIcon } from "./WhatsAppButton";
import { RegionPicker, CookieConsent, Flag } from "./Region";
import { REGIONS, setRegion, useRegion } from "../lib/region";
import { pauseSmoothScroll, scrollToTarget, startSmoothScroll } from "../lib/smoothScroll";
import { SiInstagram, SiTiktok, SiX, SiFacebook, SiYoutube, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn as SiLinkedin } from "react-icons/fa";
import { applySectionTones, initialTheme, saveTheme, savedTheme, type Theme } from "../lib/theme";

function ThemeButton({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return (
    <button className="theme-btn" type="button" aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"} onClick={onToggle}>
      <svg className="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
      <svg className="moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  );
}

function Nav({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".nav");
    const on = () => {
      setScrolled(scrollY > 20);
      // reading progress line under the header
      const max = document.documentElement.scrollHeight - innerHeight;
      nav?.style.setProperty("--sp", max > 0 ? Math.min(1, scrollY / max).toFixed(4) : "0");
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  // Lock the page behind the open drawer.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    pauseSmoothScroll(open);
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <>
      <header className={"nav" + (scrolled || open ? " s" : "")}>
        <div className="wrap in">
          <Link className="logo" to="/" aria-label="Trex Labs home">
            <img className="d" src={asset("logo-on-dark.webp")} alt="Trex Labs" width={112} height={30} />
            <img className="l" src={asset("logo-on-light.webp")} alt="" width={112} height={30} />
          </Link>
          <nav className="links" aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === "/"}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="cta">
            <Link className="btn g sm nav-demo" to="/tourism-os#demo">Book a demo</Link>
            <Link className="btn p sm nav-quote" to="/contact#quote">Get a quote</Link>
            <RegionPicker />
            <span className="nav-theme">
              <ThemeButton theme={theme} onToggle={onToggle} />
            </span>
            <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : (
                  <>
                    <path d="m12 2 10 5-10 5L2 7z" />
                    <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div className={"drawer" + (open ? " open" : "")} inert={!open} aria-hidden={!open} data-lenis-prevent="">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.to === "/"}>
            {n.label}
          </NavLink>
        ))}
        <div className="drawer-prefs">
          <span>Light or dark</span>
          <ThemeButton theme={theme} onToggle={onToggle} />
        </div>
        <Link to="/contact#quote" className="btn p" style={{ marginTop: 20, width: "100%" }}>Get a free quote</Link>
        <a href={CONTACT.whatsappChat()} target="_blank" rel="noopener noreferrer" className="btn wa-btn" style={{ marginTop: 10, width: "100%" }}>
          <WaIcon size={20} /> Chat on WhatsApp
        </a>
        <Link to="/tourism-os#demo" className="btn g" style={{ marginTop: 10, width: "100%" }}>Book a Tourism OS demo</Link>
        <a href={CONTACT.callHref} className="btn g" style={{ marginTop: 10, width: "100%" }}>Call {CONTACT.mobile}</a>
      </div>
    </>
  );
}

function Footer() {
  const region = useRegion();
  return (
    <footer className="foot">
      <div className="foot-fx" aria-hidden="true">
        <div className="foot-grid" />
        <i className="foot-glow g1" />
        <i className="foot-glow g2" />
      </div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="fgrid">
          <div className="col" style={{ gap: "18px" }}>
            <img className="logo-d" src={asset("logo-on-dark.webp")} alt="Trex Labs" width={127} height={34} style={{ height: 34, width: "auto", alignSelf: "flex-start" }} />
            <p className="small" style={{ maxWidth: 340 }}>
              Building technology since {CONTACT.since}, with a focus on travel and tourism. More inquiries and more bookings through AI, websites, apps, systems and marketing.
            </p>
            <div className="socials" aria-label="Trex Labs on social media">
              {CONTACT.socials
                .filter((x) => x.href)
                .map((x) => (
                  <a key={x.name} className={"so so-" + x.name.toLowerCase()} href={x.href} target="_blank" rel="noopener noreferrer me" aria-label={`Trex Labs on ${x.name}`} title={x.name}>
                    {x.name === "Facebook" ? <SiFacebook size={17} /> : x.name === "LinkedIn" ? <SiLinkedin size={17} /> : x.name === "Instagram" ? <SiInstagram size={17} /> : x.name === "YouTube" ? <SiYoutube size={18} /> : x.name === "TikTok" ? <SiTiktok size={16} /> : <SiX size={15} />}
                  </a>
                ))}
              <a className="so so-whatsapp" href={CONTACT.whatsappChat()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Trex Labs on WhatsApp" title="WhatsApp">
                <SiWhatsapp size={17} />
              </a>
            </div>
            <div className="row" style={{ gap: "8px", flexWrap: "wrap" }}>
              {REGIONS.map((x) => (
                <button type="button" className={"chip fchip" + (region?.code === x.code ? " on" : "")} key={x.code} onClick={() => setRegion(x.code)} aria-pressed={region?.code === x.code} title={`Set your country to ${x.name}`}>
                  <Flag r={x} size={16} />
                  {x.code === "GB" ? "UK" : x.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h2 className="fh">Services</h2>
            <Link to="/services/tourism-website-development-sri-lanka">Tourism websites</Link>
            <Link to="/services/hotel-tour-booking-engine-sri-lanka">Booking engines</Link>
            <Link to="/services/ai-chatbot-whatsapp-hotels-tour-operators">AI and WhatsApp assistants</Link>
            <Link to="/services/travel-seo-digital-marketing-sri-lanka">Travel SEO and marketing</Link>
            <Link to="/services/mobile-app-development-sri-lanka">Mobile apps</Link>
            <Link to="/services/salon-spa-booking-system-sri-lanka">Salon and spa booking</Link>
            <Link to="/services">All services</Link>
          </div>
          <div>
            <h2 className="fh">Company</h2>
            <Link to="/tourism-os">Tourism OS</Link>
            <Link to="/about">About</Link>
            <Link to="/work">Work</Link>
            <Link to="/guides">Guides</Link>
            <Link to="/contact#quote">Get a quote</Link>
            <Link to="/contact#visit">Visit our office</Link>
          </div>
          <div>
            <h2 className="fh">Contact</h2>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <a href={CONTACT.whatsappChat()} target="_blank" rel="noopener noreferrer" className="wa-link">
              <WaIcon size={16} /> WhatsApp {CONTACT.mobile}
            </a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <Link to="/contact#visit" className="small">{CONTACT.office}. Visits by appointment.</Link>
          </div>
        </div>
        <BigWord />
        <p className="foot-xmas xmas-only">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l2.6 6.3L21 9.2l-4.9 4.3L17.6 20 12 16.6 6.4 20l1.5-6.5L3 9.2l6.4-.9z" />
          </svg>
          Merry Christmas and a happy 2027 from all of us at Trex Labs.
        </p>
        <div className="foot-bar">
          <span className="small">© 2026 Trex Labs (Pvt) Ltd. Registered in Sri Lanka, {CONTACT.regNo}.</span>
          <span className="foot-links">
            <Link to="/privacy">Privacy &amp; cookies</Link>
            <span aria-hidden="true">|</span>
            <button type="button" onClick={() => window.dispatchEvent(new Event("trex-cookie-settings"))}>
              Cookie settings
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}

/**
 * The large "Trex Labs" word in the footer. When it comes into view, the letters spring up one after
 * another out of a blur; then a slow light sweep runs across them. It replays each time it comes back into view.
 */
function BigWord() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("bw-in", "bw-done");
      return;
    }
    let t = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= 0.35) {
          el.classList.add("bw-in");
          clearTimeout(t);
          t = window.setTimeout(() => el.classList.add("bw-done"), 1700);
        } else if (!e.isIntersecting) {
          clearTimeout(t);
          el.classList.remove("bw-in", "bw-done");
        }
      },
      { threshold: [0, 0.35] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);
  return (
    <div className="bigword" ref={ref} aria-hidden="true">
      {"Trex Labs".split("").map((ch, i) => (
        <span key={i} className={ch === " " ? "bw-sp" : undefined} style={{ ["--i" as string]: i }}>
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </div>
  );
}

/** Scrolls to #hash targets after navigation, otherwise to the top of the new page. */
function useScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Pages load on demand, so keep looking for the target for a moment before scrolling to it.
      let tries = 0;
      let raf = 0;
      const find = () => {
        const el = document.getElementById(id);
        if (el) scrollToTarget(el);
        else if (tries++ < 90) raf = requestAnimationFrame(find);
      };
      raf = requestAnimationFrame(find);
      return () => cancelAnimationFrame(raf);
    } else {
      scrollToTarget(0, { immediate: true });
    }
  }, [pathname, hash]);
}

/** Outline scroll-to-top button whose ring fills with page scroll progress. */
function ScrollTop() {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
      el.style.setProperty("--off", (144.5 * (1 - p)).toFixed(2));
      el.classList.toggle("on", scrollY > 480);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      className="totop"
      aria-label="Back to top"
      onClick={() => scrollToTarget(0)}
    >
      <svg className="ring" viewBox="0 0 50 50" aria-hidden="true">
        <circle cx="25" cy="25" r="23" stroke="rgba(255,255,255,.14)" />
        <circle className="bar" cx="25" cy="25" r="23" />
      </svg>
      <svg className="arw" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

/** Dark and light mode: the saved choice, else the system setting, switched by the moon and sun button. */
function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: light)");
    const on = (e: MediaQueryListEvent) => !savedTheme() && setTheme(e.matches ? "light" : "dark");
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  const toggle = useCallback(() => {
    const root = document.documentElement;
    root.classList.add("theme-anim");
    setTheme((t) => {
      const next = t === "light" ? "dark" : "light";
      saveTheme(next);
      return next;
    });
    window.setTimeout(() => root.classList.remove("theme-anim"), 700);
  }, []);
  return { theme, toggle };
}

export function Layout() {
  const main = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();
  useScrollToHash();
  useEffect(() => startSmoothScroll(), []);
  useEffect(() => trackContactClicks(), []);

  // Colour the sections for the theme, and again whenever a page's sections arrive (pages load on demand).
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    applySectionTones(theme);
    const el = main.current;
    if (!el) return;
    const mo = new MutationObserver(() => applySectionTones(theme));
    mo.observe(el, { childList: true });
    return () => mo.disconnect();
  }, [theme, pathname]);

  useSiteMotion(main, pathname);
  useEffect(() => {
    applyRouteSeo(pathname);
  }, [pathname]);
  return (
    <>
      <Nav theme={theme} onToggle={toggle} />
      <ScrollTop />
      <Snow />
      <WhatsAppButton />
      <CookieConsent />
      <Assistant />
      <main ref={main} key={pathname}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
