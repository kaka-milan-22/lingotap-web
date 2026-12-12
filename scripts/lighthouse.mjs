import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { mkdir, writeFile } from "node:fs/promises";
import { serve } from "./server.mjs";
const site = await serve();
await mkdir("reports/lighthouse", { recursive: true });
try {
  for (const desktop of [false, true]) {
    const chrome = await launch({
      chromeFlags: ["--headless", "--disable-extensions", "--no-sandbox"],
    });
    try {
      const flags = {
        port: chrome.port,
        output: "html",
        logLevel: "error",
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
      };
      const config = desktop
        ? {
            extends: "lighthouse:default",
            settings: {
              formFactor: "desktop",
              screenEmulation: {
                mobile: false,
                width: 1440,
                height: 900,
                deviceScaleFactor: 1,
                disabled: false,
              },
              throttling: {
                rttMs: 40,
                throughputKbps: 10240,
                cpuSlowdownMultiplier: 1,
              },
            },
          }
        : undefined;
      const result = await lighthouse(site.base + "/", flags, config);
      const name = desktop ? "desktop" : "mobile";
      await writeFile("reports/lighthouse/" + name + ".html", result.report);
      const summary = Object.fromEntries(
        Object.entries(result.lhr.categories).map(([k, v]) => [
          k,
          Math.round(v.score * 100),
        ]),
      );
      console.log(name, summary);
      await writeFile(
        "reports/lighthouse/" + name + ".json",
        JSON.stringify(result.lhr, null, 2),
      );
    } finally {
      chrome.kill();
    }
  }
} finally {
  await site.close();
}
