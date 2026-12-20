import { IMAGE_VARIANTS } from "../data/imageVariants";

/** Path to a file in /public/img that works for both the root build and the relative (static) build. */
export const asset = (name: string) => `${import.meta.env.BASE_URL}img/${name}`;

/**
 * srcset for an image that has smaller copies (see scripts/make-image-variants.py), or undefined.
 * Pair it with `sizes` (how wide the image is shown) so the browser picks the smallest file that stays sharp.
 */
export const srcSet = (name: string) => IMAGE_VARIANTS[name]?.map(([w, f]) => `${asset(f)} ${w}w`).join(", ");
