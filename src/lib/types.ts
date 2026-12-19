import type { CSSProperties } from "react";

/** Inline style object that may also set CSS custom properties such as --d or --i. */
export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

/** Section colour tone from the design: dark, light, or mist (a very pale blue). */
export type Tone = "dark" | "light" | "mist";
