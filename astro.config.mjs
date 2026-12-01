// VEON demo: static Astro build. SITE_URL (and SITE_BASE for a sub-path) come from the environment at publish time:
// they give absolute Open Graph URLs; nothing points to the client's current site.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.SITE_BASE || undefined,
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
  devToolbar: { enabled: false },
});
