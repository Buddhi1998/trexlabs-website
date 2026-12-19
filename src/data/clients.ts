/**
 * Client logos, used in the "Trusted by" strip (home, Tourism OS) and the client wall (Work page).
 *
 * To add a client: put the logo in public/img/clients/ (WebP or PNG, transparent background, about 220px tall,
 * trimmed close to the artwork) and add a line below.
 *  - `plate`: only for logos that sit on their own brand colour (e.g. white text on black). Leave it out for
 *    logos on a transparent background; they show on a clean white plate.
 *  - `travel`: true for tour, travel and hospitality brands (shown first, and on the Tourism OS page).
 * Clients without a logo yet can go in CLIENTS_MORE; they are listed by name on the Work page.
 */
export type Client = {
  name: string;
  logo: string;
  kind: string;
  travel?: boolean;
  plate?: string;
};

export const CLIENTS: Client[] = [
  { name: "Leisure in Lanka Tours", logo: "leisure-in-lanka-tours.webp", kind: "Tours & travel", travel: true },
  { name: "Ceylon Loop", logo: "ceylon-loop.webp", kind: "Tours & travel", travel: true },
  { name: "Rohan Tours Sri Lanka", logo: "rohan-tours.webp", kind: "Tours & transfers", travel: true },
  { name: "Elephant Leo Travels", logo: "elephant-leo-travels.webp", kind: "Wildlife tours", travel: true },
  { name: "Ceylonian Travels", logo: "ceylonian-travels.webp", kind: "Tours & travel", travel: true },
  { name: "HeyDay Tours", logo: "heyday-tours.webp", kind: "Tours & travel", travel: true },
  { name: "Ceylora Travels", logo: "ceylora-travels.webp", kind: "Tours & travel", travel: true },
  { name: "Fa Tours", logo: "fa-tours.webp", kind: "Tours & travel", travel: true },
  { name: "Adventure Tours", logo: "adventure-tours.webp", kind: "Tuk-tuk adventures", travel: true },
  { name: "Fast Track Travels & Tours", logo: "fast-track-travels.webp", kind: "Transfers & tours", travel: true },
  { name: "Roll Trips Tours", logo: "roll-trips-tours.webp", kind: "Tours & travel", travel: true },
  { name: "Ayurveda Seth Arana", logo: "ayurveda-seth-arana.webp", kind: "Ayurveda & wellness", travel: true },
  { name: "Sukie Ceylon", logo: "sukie-ceylon.webp", kind: "Ceylon produce", plate: "#80053E" },
  { name: "Oracle Homes", logo: "oracle-homes.webp", kind: "Property", plate: "#010101" },
  { name: "Akram Lands", logo: "akram-lands.webp", kind: "Land & property" },
  { name: "RedDot Auto Lanka", logo: "reddot-auto-lanka.webp", kind: "Automotive" },
  { name: "FixNow", logo: "fixnow.webp", kind: "Property maintenance" },
  { name: "Cricksal Arena", logo: "cricksal-arena.webp", kind: "Indoor sports" },
];

/** Clients we've worked with whose logos aren't on the site yet. */
export const CLIENTS_MORE: string[] = [
  "Alcora Holidays",
  "Visiting Lanka",
  "Ceylonvo Cab Service & Tours",
  "Salon Manali",
];
