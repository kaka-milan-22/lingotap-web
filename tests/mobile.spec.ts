import { devices, expect, test } from "@playwright/test";
test("iPhone WebKit and Android Chrome in portrait and landscape", async () => {
  const { webkit, chromium } = await import("@playwright/test");
  for (const [engine, device] of [
    [webkit, "iPhone 15 Pro"],
    [chromium, "Pixel 7"],
  ] as const) {
    const browser = await engine.launch(
      engine === chromium
        ? { channel: process.env.CHROME_CHANNEL || "chrome" }
        : {},
    );
    try {
      const context = await browser.newContext(devices[device]),
        page = await context.newPage();
      await page.goto("http://127.0.0.1:4389/");
      await page.locator(".try").tap();
      await page.locator(".word").tap();
      await page.locator(".save").tap();
      await expect(page.locator(".save")).toHaveText("Word saved");
      const viewport = page.viewportSize()!;
      await page.setViewportSize({
        width: viewport.height,
        height: viewport.width,
      });
      await expect(page.locator(".ctas .install")).toBeHidden();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
    } finally {
      await browser.close();
    }
  }
});
