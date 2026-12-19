# Trex Labs website (React)

The Trex Labs website (design version 3) as a React app: 7 pages, dark and light mode, a real-time 3D globe (three.js) that links Sri Lanka to the UK, Australia and New Zealand, scroll motion, and a layout that works on phone, tablet and desktop.

Built with **Vite + React 19 + TypeScript**, **React Router**, and **three.js / @react-three/fiber** for the globe.

This is a real Node.js project, not plain HTML pages: every page and section is a React component in `src/`, and you run, build and deploy it with npm. The `dist/` folder that `npm run build` makes is what goes on the web host.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Build it for the web

```bash
npm run build
```

This makes a `dist/` folder with plain HTML, CSS, JS and images. Upload that folder to any web host.

**Every page is prebuilt as full HTML** (`index.html`, `about.html`, `solutions.html`, … and `404.html`). Google and AI answer engines (ChatGPT, Claude, Perplexity), which mostly don't run JavaScript, read the complete page: text, title, description and structured data. In the browser, React then takes over the same HTML without repainting it.

The site uses clean URLs like `/work` and `/about`, served from `work.html`, `about.html`:

- **Vercel**: import the project. It detects Vite. The included `vercel.json` (`cleanUrls`) already handles it.
- **Netlify**: build command `npm run build`, publish folder `dist`. Netlify serves `about.html` at `/about` and `404.html` for unknown pages by default.
- **cPanel / Apache**: upload `dist/` to `public_html`. The included `public/.htaccess` already handles it.
- **Nginx**: `try_files $uri $uri.html =404; error_page 404 /404.html;`

No server setup at all? Run `npm run build:static` instead. It uses `#/work` style URLs and opens from any folder.

## Where to change things

| What | Where |
| --- | --- |
| Phone, email, office, registration number, menu links | `src/data/company.ts` |
| Client quotes | `src/data/testimonials.ts` |
| Video reviews (YouTube Shorts links) | `src/data/videoReviews.ts` — paste a Shorts link and the section appears |
| Team names, roles and qualifications | `src/data/team.ts` — add real degrees/certificates to `credentials` |
| Site assistant answers ("Ask Trex AI") | `src/lib/assistant.ts` |
| Phone-call link, WhatsApp messages, social profiles, founding year | `src/data/company.ts` (`callHref`, `whatsappChat`, `socials`, `since`) |
| Office map / directions address | `src/sections/Trust.tsx` (`MAP_Q`) |
| Team groups (by what clients get) | `src/data/team.ts` |
| Globe markets (cities and coordinates) | `src/data/markets.ts` |
| Page content | `src/pages/*.tsx`, one file per page, one function per section |
| Sections used on more than one page: travel platforms, technology, client base | `src/sections/*.tsx` |
| Dark and light mode | `src/lib/theme.ts` (how sections are coloured) and the button in `src/components/Layout.tsx` |
| Colours, fonts, spacing | `src/styles/site.css` (variables at the top) |
| Images | `public/img/` |
| Client logos in the "Trusted by" strip | `src/data/clients.ts` + files in `public/img/clients/` (SVG or transparent PNG) |
| Tourism website video and its cover image | `public/video/` (`tourism-websites.mp4` full video, `tourism-websites-teaser.mp4` silent 10-second preview loop, and their cover images); the section is `src/sections/TourismPromo.tsx` |
| 3D globe | `src/components/Globe.tsx` |
| Scroll reveals, counters, tilt, sticky stories, guest-journey line | `src/lib/useSiteMotion.ts` (driven by `data-r`, `data-count`, `data-tilt`, `data-story`, `data-journey` attributes in the pages) |
| Travel platform tabs (auto-play, keyboard) | `src/lib/useAutoTabs.ts` |

## Search, AI answers (SEO, AEO, GEO) and speed

- **Prebuilt pages**: `scripts/prerender.mjs` (runs as part of `npm run build`) renders each page with `src/entry-server.tsx`.
- **Titles, descriptions and structured data**: all in `src/lib/seo.ts`, one place for every page. It covers the organisation (with registration number, founding year, services and areas served), the website, page types, breadcrumbs, the Tourism OS product, the services list and the tourism-websites video. The FAQ adds its own FAQ data on the home page.
- **For crawlers**: `public/robots.txt` lets search and AI crawlers in, `public/sitemap.xml` lists the pages, the main image and the video, and `public/llms.txt` gives AI tools a plain-language summary.
- **Speed**: page intros appear with CSS alone (no waiting for JavaScript), inner pages are fetched in the background, the 3D globe starts on the visitor's first move, images load lazily, and the header never shifts while fonts load.
- When you add pages, add them to `ROUTE_META` in `src/lib/seo.ts`, to `src/entry-server.tsx`, and to `public/sitemap.xml`.

## Dark and light mode

The moon and sun button in the menu switches modes. The site starts in the visitor's system setting and remembers their choice. In light mode the sections alternate white and pale blue; in dark mode they alternate two shades of navy, as in the design. The globe and its labels switch colours with their section.

## Before going live

- **Video reviews:** add the clients' YouTube Shorts links in `src/data/videoReviews.ts`. Until there is at least one, the section is hidden on the live site (it shows sample cards only in `npm run dev`).
- **Team qualifications:** add each person's real degrees or certificates in `src/data/team.ts`. Empty ones are not shown.
- **Site assistant:** works out of the box with built-in answers. To connect a real AI model, set `VITE_ASSISTANT_URL` in `.env` to your own endpoint (it receives `POST { message, history }` and returns `{ reply }`). Keep API keys on that server.
- **YouTube is allowed** in the security headers (`vercel.json`, `public/.htaccess`) so the Shorts can play. If you host elsewhere, allow `frame-src https://www.youtube-nocookie.com` and `img-src https://i.ytimg.com`.

- **Quote form delivery.** Requests are emailed to info@trexlabs.net through FormSubmit (no account needed). The first request ever sent triggers a one-time "Activate form" email to info@trexlabs.net: click it once and every request after that arrives. To use another service, set `VITE_FORM_ENDPOINT` in `.env` (see `src/lib/quote.ts`). Phone numbers are checked before sending, and visitors can also send the same details on WhatsApp.

## Project layout

```
src/
  main.tsx            app entry
  App.tsx             routes for the 7 pages
  components/         Layout (nav, footer, theme switch), Globe, Testimonials, CTA, text effects
  sections/           Travel platforms, Technology, Client base (shared by several pages)
  pages/              Home, Tourism OS, Solutions, Work, About, Contact, Design system
  data/               company details, quotes, globe markets, land map for the globe
  lib/                scroll motion hook, helpers
  styles/             site.css, react.css, fonts
public/img/           all images
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server with live reload |
| `npm run build` | Production build in `dist/` (clean URLs) |
| `npm run build:static` | Build with `#/` URLs that opens from any folder |
| `npm run preview` | Serve the last build locally to check it |
| `npm run typecheck` | Check TypeScript types |

© 2026 Trex Labs (Pvt) Ltd

## Visitor features (December 2026)

- **Country picker and personalisation**: `src/lib/region.ts`, `src/components/Region.tsx`. The country comes from `api/geo.js` (a Vercel Edge Function reading Vercel's IP-country header, which returns only a two-letter code), falling back to the browser time zone. It sets the header flag, the quote form's country, the first WhatsApp message and the "outside Sri Lanka" note.
- **Cookie banner**: asks once and stores `trex-consent` (`all` or `essential`). Google Analytics (`VITE_GA_ID`) loads only after "Accept all". "Cookie settings" in the footer reopens it. The Privacy page is at `/privacy` (`src/pages/PrivacyPage.tsx`).
- **Smooth scrolling**: Lenis (`src/lib/smoothScroll.ts`), on mouse and trackpad only, and off when the visitor prefers reduced motion. Add `data-lenis-prevent` to any inner scroll area.
- **Loading screen**: inline in `index.html` (`#preload`). It shows on the first page of a visit only, for under 2 seconds.
- **Office map**: `src/sections/Trust.tsx` (`OFFICE` coordinates, `MAP_LINK`).
- **Social icons**: `socials` in `src/data/company.ts`. Add the Facebook and YouTube addresses there to show those icons.
