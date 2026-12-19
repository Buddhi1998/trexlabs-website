/**
 * Video reviews from real clients, posted as YouTube Shorts.
 *
 * To add one: upload the client's video to YouTube as a Short, then paste its link below.
 * Any YouTube link works: https://youtube.com/shorts/ID, https://youtu.be/ID or https://www.youtube.com/watch?v=ID
 *
 * The "Video reviews" section on the home page appears on the live site as soon as there is at least one link here.
 * (While the list is empty, the section only shows sample cards in `npm run dev`, never on the live site.)
 */
export type VideoReview = {
  /** The YouTube Shorts link. */
  url: string;
  /** Client's name, as they agreed to be shown. */
  name: string;
  /** Their role and business, e.g. "Founder, Ceylon Loop". */
  business: string;
  /** Optional one-line pull quote shown under the video. */
  quote?: string;
};

export const VIDEO_REVIEWS: VideoReview[] = [
  // { url: "https://youtube.com/shorts/XXXXXXXXXXX", name: "Mr. Tharindu Rajamanthri", business: "Founder, Ceylon Loop", quote: "Guests from any country book with us in minutes." },
];

/** Extracts the 11-character video id from any common YouTube link, or returns null. */
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:shorts\/|embed\/|live\/|watch\?(?:.*&)?v=)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
