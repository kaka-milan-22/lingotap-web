import { modified } from "./scripts/dates.mjs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  site: "https://lingotap.kakacn.com",
  output: "static",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "zh-cn", "zh-tw", "ja", "ko", "es", "fr", "it"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      serialize: (item) => ({ ...item, lastmod: modified(item.url) }),
      filter: (url) => !url.endsWith("/404/"),
    }),
  ],
  vite: { plugins: [tailwind()] },
  build: { inlineStylesheets: "never" },
  devToolbar: { enabled: false },
});
