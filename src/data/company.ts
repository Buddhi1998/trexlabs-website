/** Company details from the Trex Labs company profile (2026). */
export const CONTACT = {
  phone: "+94 11 491 7060",
  phoneHref: "tel:+94114917060",
  mobile: "+94 77 459 7060",
  mobileHref: "tel:+94774597060",
  email: "info@trexlabs.net",
  whatsappUrl: "https://wa.me/94774597060",
  office: "Nugegoda, Sri Lanka",
  regNo: "PV 00336526",
  /** Rings Trex Labs straight away (a real phone call, not WhatsApp). */
  callHref: "tel:+94774597060",
  /** WhatsApp chat with a ready first message (pass your own text to change it). */
  whatsappChat: (msg = "Hi Trex Labs, I found you on your website and I'd like to talk about my business.") =>
    "https://wa.me/94774597060?text=" + encodeURIComponent(msg),
  /** Official social profiles (from the company profile). */
  // Add the Facebook page and YouTube channel addresses to show those icons too (empty ones are hidden).
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61593796462467" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/trex-labs" },
    { name: "Instagram", href: "https://www.instagram.com/trex_labs" },
    { name: "YouTube", href: "" },
    { name: "TikTok", href: "https://www.tiktok.com/@trex_labs" },
    { name: "X", href: "https://x.com/TrexLabs" },
  ] as { name: "Facebook" | "LinkedIn" | "Instagram" | "YouTube" | "TikTok" | "X"; href: string }[],
  /** Year Trex Labs started; the "8+ years" figures on the site come from this. */
  since: 2018,
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/tourism-os", label: "Tourism OS" },
  { to: "/solutions", label: "Solutions" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];
