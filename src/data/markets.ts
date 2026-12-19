export type Market = { key: string; label: string; lat: number; lon: number };

/** Where Trex Labs works. Sri Lanka is the hub every arc starts from. */
export const HUB: Market = { key: "lk", label: "Sri Lanka · HQ", lat: 6.93, lon: 79.85 };

export const MARKETS: Market[] = [
  HUB,
  { key: "uk", label: "United Kingdom", lat: 51.5, lon: -0.12 },
  { key: "au", label: "Australia", lat: -33.87, lon: 151.2 },
  { key: "nz", label: "New Zealand", lat: -36.85, lon: 174.76 },
];
