import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  workers: 3,
  use: {
    baseURL: "http://127.0.0.1:4389",
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  },
  webServer: {
    command: "node scripts/server.mjs 4389",
    url: "http://127.0.0.1:4389",
    reuseExistingServer: false,
  },
});
