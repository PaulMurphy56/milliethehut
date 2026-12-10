import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://milliethehut.co.uk",
  redirects: { "/book-v2/": { destination: "/book/", status: 301 } },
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
