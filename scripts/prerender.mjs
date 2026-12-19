// Writes a static HTML file for every page into dist/, with that page's full content,
// title, description, canonical, social tags and structured data already in the HTML.
// Runs after `vite build` and the server build (see "build" in package.json).
import { readFileSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, ".ssr");
const entry = readdirSync(ssrDir).find((f) => f.startsWith("entry-server") && f.endsWith(".js"));
const { render, headHtml, ROUTE_META } = await import(pathToFileURL(join(ssrDir, entry)).href);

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
  writeFileSync(join(dist, file), page(path));
}
writeFileSync(join(dist, "404.html"), page("/404"));
rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages + 404.html`);
