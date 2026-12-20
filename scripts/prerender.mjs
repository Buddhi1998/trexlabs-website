// Writes a static HTML file for every page into dist/, with that page's full content,
// title, description, canonical, social tags and structured data already in the HTML.
// Runs after `vite build` and the server build (see "build" in package.json).
import { readFileSync, writeFileSync, rmSync, readdirSync, mkdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, ".ssr");
const entry = readdirSync(ssrDir).find((f) => f.startsWith("entry-server") && f.endsWith(".js"));
const { render, headHtml, ROUTE_META, SERVICES_PAGES, GUIDES } = await import(pathToFileURL(join(ssrDir, entry)).href);

const template = readFileSync(join(dist, "index.html"), "utf8");

// Preload the two self-hosted fonts with their real (hashed) file names.
const fonts = readdirSync(join(dist, "assets")).filter((f) => /^(sora|inter)-.*\.woff2$/.test(f));
const fontLinks = fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join("\n    ");

function page(path) {
  let body = render(path);
  // React adds resource hints (image preloads) at the start of its output; they belong in <head>,
  // and leaving them in the page body would stop the browser app from attaching to the HTML.
  const hints = body.match(/^(?:<link[^>]*>)+/)?.[0] ?? "";
  body = body.slice(hints.length);
  return template
    .replace(/<!--head:start-->[\s\S]*?<!--head:end-->/, `${headHtml(path)}\n    ${fontLinks}\n    ${hints}`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    // The page content is in the HTML now; keep only the no-JavaScript style fix from the fallback block.
    .replace(/<noscript>\s*(<style>[\s\S]*?<\/style>)[\s\S]*?<\/noscript>/, "<noscript>$1</noscript>");
}

// "/" -> index.html, "/about" -> about.html (served at /about on Vercel, Netlify and Apache, see config files).
const routes = Object.keys(ROUTE_META);
for (const path of routes) {
  const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  mkdirSync(dirname(join(dist, file)), { recursive: true });
  writeFileSync(join(dist, file), page(path));
}
writeFileSync(join(dist, "404.html"), page("/404"));

// Sitemap: add every page that isn't listed yet (service pages, guides and anything new), so nothing is missed.
const SITE = "https://trexlabs.net";
const today = new Date().toISOString().slice(0, 10);
const smPath = join(dist, "sitemap.xml");
let sm = readFileSync(smPath, "utf8");
const listed = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const skip = new Set(["/design-system"]);
const extra = routes
  .filter((p) => !skip.has(p) && !listed.has(SITE + (p === "/" ? "/" : p)))
  .map((p) => {
    const guide = p.startsWith("/guides/");
    const svc = p.startsWith("/services/");
    const pr = svc ? "0.9" : guide ? "0.8" : "0.7";
    return `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${guide ? "monthly" : "weekly"}</changefreq>\n    <priority>${pr}</priority>\n  </url>`;
  });
if (extra.length) writeFileSync(smPath, sm.replace("</urlset>", extra.join("\n") + "\n</urlset>"));

// llms.txt: a plain-language map for AI tools, with each service and guide and its one-paragraph answer.
const llmsPath = join(dist, "llms.txt");
const llms = readFileSync(llmsPath, "utf8");
const svcLines = SERVICES_PAGES.map((x) => `- [${x.h1}](${SITE}/services/${x.slug}): ${x.answer}`).join("\n");
const guideLines = GUIDES.map((x) => `- [${x.h1}](${SITE}/guides/${x.slug}): ${x.answer}`).join("\n");
writeFileSync(llmsPath, llms.replace("\n## FAQ", `\n## Services in detail\n\n${svcLines}\n\n## Guides\n\n${guideLines}\n\n## FAQ`));
console.log(`sitemap: +${extra.length} pages; llms.txt: ${SERVICES_PAGES.length} services, ${GUIDES.length} guides`);
rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages + 404.html`);
