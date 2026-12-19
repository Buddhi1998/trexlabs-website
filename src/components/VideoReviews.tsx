import { useState } from "react";
import { Split } from "./Split";
import { VIDEO_REVIEWS, youtubeId, type VideoReview } from "../data/videoReviews";
import { TESTIMONIALS } from "../data/testimonials";
import type { Tone } from "../lib/types";

/** Sample cards are shown only while building the site (npm run dev and the preview build), never on the live site. */
const SHOW_SAMPLES = import.meta.env.DEV || import.meta.env.MODE === "preview";

const Play = () => (
  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="#fff">
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
  </svg>
);

/** One YouTube Short: a light thumbnail first, the real player only after a tap (faster pages, no tracking until then). */
function ShortCard({ v }: { v: VideoReview }) {
  const id = youtubeId(v.url);
  const [play, setPlay] = useState(false);
  if (!id) return null;
  return (
    <figure className="vr">
      <div className="vr-frame">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
            title={`Video review from ${v.name}, ${v.business}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="vr-poster" onClick={() => setPlay(true)} aria-label={`Play video review from ${v.name}, ${v.business}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="vr-play"><Play /></span>
          </button>
        )}
      </div>
      <figcaption className="vr-cap">
        {v.quote && <span className="vr-q">“{v.quote}”</span>}
        <b>{v.name}</b>
        <span className="small">{v.business}</span>
        <a className="vr-yt" href={v.url} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
      </figcaption>
    </figure>
  );
}

/** Placeholder used only while the real Shorts links are being collected. */
function SampleCard({ name, business, initials }: { name: string; business: string; initials: string }) {
  return (
    <figure className="vr sample">
      <div className="vr-frame">
        <div className="vr-poster" aria-hidden="true">
          <span className="av">{initials}</span>
          <span className="vr-play"><Play /></span>
          <span className="vr-soon">Sample · add the Shorts link</span>
        </div>
      </div>
      <figcaption className="vr-cap">
        <b>{name}</b>
        <span className="small">{business}</span>
      </figcaption>
    </figure>
  );
}

/** "Video reviews": real clients on camera, from YouTube Shorts listed in src/data/videoReviews.ts. */
export function VideoReviews({ tone }: { tone: Tone }) {
  const videos = VIDEO_REVIEWS.filter((v) => youtubeId(v.url));
  if (!videos.length && !SHOW_SAMPLES) return null;
  return (
    <section className={`${tone} sect`} id="video-reviews" style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
          <div className="col" style={{ gap: "18px", maxWidth: "640px" }}>
            <span className="eyebrow" data-r="">Video reviews</span>
            <Split as="h2" className="h3">Hear it from our clients, on camera.</Split>
          </div>
          <span className="small" data-r="">Real clients · unscripted · on YouTube</span>
        </div>
        <div className="vr-rail" data-r="">
          {videos.length
            ? videos.map((v) => <ShortCard key={v.url} v={v} />)
            : TESTIMONIALS.slice(0, 4).map((t) => <SampleCard key={t.name} name={t.name} business={t.role} initials={t.initials} />)}
        </div>
      </div>
    </section>
  );
}
