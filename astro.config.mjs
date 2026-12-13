import { defineConfig } from "astro/config";
import { unlink } from "node:fs/promises";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

/** Keep filled portal secrets out of dist even if a local build sees them in public/. */
function stripPortalSecrets() {
  return {
    name: "strip-portal-secrets",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const secrets = ["api/portal/config.local.php", "portal-config.local.php"];
        for (const rel of secrets) {
          try {
            await unlink(new URL(rel, dir));
          } catch (err) {
            if (!err || err.code !== "ENOENT") throw err;
          }
        }
      },
    },
  };
}

export default defineConfig({
  site: "https://windowmaintenance.co.nz",
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) =>
        !page.endsWith("/thanks/") &&
        !page.endsWith("/blog/christmas-closure-2025/") &&
        !page.endsWith("/portal/"),
    }),
    stripPortalSecrets(),
  ],
});
