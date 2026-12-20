import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/config/site";
import { LASTMOD } from "./src/config/lastmod";

export default defineConfig({
  site: SITE_URL,
  trailingSlash: "always",
  integrations: [
    sitemap({
      // lastmod לפי תאריך העדכון האמיתי של כל עמוד (src/config/lastmod.ts)
      serialize(item) {
        const path = new URL(item.url).pathname;
        const date = LASTMOD[path];
        if (date) item.lastmod = new Date(date + "T00:00:00Z").toISOString();
        return item;
      },
    }),
  ],
  build: {
    inlineStylesheets: "auto",
  },
});
