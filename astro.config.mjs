import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://milliethehut.co.uk",
  integrations: [
    sitemap({
      filter: (url) => new URL(url).pathname.replace(/\/$/, "") !== "/book-v2",
    }),
  ],
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
});
