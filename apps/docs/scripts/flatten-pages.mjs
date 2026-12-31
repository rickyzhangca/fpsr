// The build writes /guide as guide/index.html, which Cloudflare Pages serves at /guide/,
// while the sitemap, canonicals and links all say /guide. As guide.html it is served there.
import { globSync, renameSync } from "node:fs";
import path from "node:path";

const dist = path.resolve(import.meta.dirname, "../dist");
const pages = globSync("**/index.html", { cwd: dist }).filter((page) => page !== "index.html");
if (pages.length === 0) {
  throw new Error(`No pages to flatten in ${dist}`);
}
for (const page of pages) {
  renameSync(path.join(dist, page), path.join(dist, `${path.dirname(page)}.html`));
}
console.log(`Flattened ${pages.length} pages`);
