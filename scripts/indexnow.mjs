/**
 * Tells Bing, Yandex, Seznam and other IndexNow engines that the site's pages changed, so they recrawl quickly.
 * Run after a deploy is live:   node scripts/indexnow.mjs
 * (Google doesn't use IndexNow; for Google, use Search Console's "Request indexing".)
 * The key below is public by design: engines check it at https://trexlabs.net/c7af7e7ad696461ade700722f92ef1c6.txt
 */
import { readFileSync } from "node:fs";

const KEY = "c7af7e7ad696461ade700722f92ef1c6";
const HOST = "trexlabs.net";
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const fromSitemap = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
// The build adds service pages and guides to the sitemap; include them from the built copy when it exists.
let built = [];
try {
  built = [...readFileSync(new URL("../dist/sitemap.xml", import.meta.url), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
} catch {}
const urlList = [...new Set([...fromSitemap, ...built])];

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: sent ${urlList.length} URLs, answer ${res.status} ${res.statusText}`);
console.log(res.status === 200 || res.status === 202 ? "Done. Engines will recrawl soon." : "Check the key file is live, then try again later.");
