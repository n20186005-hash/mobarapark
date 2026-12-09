import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://mobarapark.com",
  output: "static",
  integrations: [sitemap({ filter: (page) => new URL(page).pathname !== "/privacy/" })],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    responsiveStyles: true,
  },
});
