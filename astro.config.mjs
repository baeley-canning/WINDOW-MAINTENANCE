import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import { readdirSync, readFileSync } from "node:fs";

const SITE = "https://windowmaintenance.co.nz";
const BATCH_DATE = "2026-12-22";

function blogLastmods() {
  const map = {};
  const dir = new URL("./src/content/blog/", import.meta.url);
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".md")) continue;
    const text = readFileSync(new URL(file, dir), "utf8");
    const slug = file.replace(/\.md$/, "");
    const updated = text.match(/^updatedDate:\s*["']?(\d{4}-\d{2}-\d{2})/m);
    const published = text.match(/^pubDate:\s*["']?(\d{4}-\d{2}-\d{2})/m);
    const contentDate = updated?.[1] || published?.[1] || BATCH_DATE;
    map[`${SITE}/blog/${slug}/`] = contentDate > BATCH_DATE ? contentDate : BATCH_DATE;
  }
  return map;
}

const LASTMOD = blogLastmods();

export default defineConfig({
  site: SITE,
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) =>
        !page.endsWith("/thanks/") &&
        !page.endsWith("/blog/christmas-closure-2025/"),
      serialize(item) {
        item.lastmod = LASTMOD[item.url] || BATCH_DATE;
        return item;
      },
    }),
  ],
});
