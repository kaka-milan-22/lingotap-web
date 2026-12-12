import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  workers: 3,
  projects: [
    {
      name: "site",
      testIgnore: ["**/mobile-feedback.spec.ts", "**/provider-guides.spec.ts"],
    },
    ...(["chromium", "webkit"] as const).map((browserName) => ({
      name: "mobile-" + browserName,
      testMatch: ["**/mobile-feedback.spec.ts", "**/provider-guides.spec.ts"],
      use: {
        ...devices["iPhone 15 Pro"],
        browserName,
        channel: browserName === "chromium" ? "chrome" : undefined,
      },
    })),
  ],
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
