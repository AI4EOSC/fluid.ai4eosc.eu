import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://fluid.ai4eosc.eu",
  integrations: [sitemap()],
});
