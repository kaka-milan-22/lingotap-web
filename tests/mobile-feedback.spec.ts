import { expect, test } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { langs, origin, path } from "../src/lib/site";

const sizes = [
  [375, 812],
  [390, 844],
  [393, 852],
  [430, 932],
  [768, 1024],
] as const;
for (const lang of langs) {
  test(lang + " · touch, copy and responsive layout", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: async (value: string) => {
            document.body.dataset.testClipboard = value;
          },
        },
      });
    });
    await page.goto(path(lang));
    await page.evaluate(() => document.fonts.ready);
    const copy = page.locator(".ctas .copy");
    const originalLabel = await copy.locator(".copy-default").innerText();
    const copiedLabel = await page.locator("body").getAttribute("data-copied");
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      for (const dark of [true, false]) {
        if (!dark) await page.locator(".theme").tap();
        const shape = await page.evaluate(() => {
          const rect = (selector: string) =>
            document.querySelector(selector)!.getBoundingClientRect();
          const scene = rect("#demo"),
            meaning = rect(".meaning"),
            title = rect(".passage h2");
          return {
            overflow: document.documentElement.scrollWidth > innerWidth,
            left: scene.left,
            right: innerWidth - scene.right,
            bar: rect(".bar").height,
            cta: rect(".try").height,
            demoTop: scene.top,
            contained:
              meaning.left >= scene.left &&
              meaning.right <= scene.right + 1 &&
              title.bottom <= rect(".browser").bottom,
          };
        });
        expect(shape.overflow).toBe(false);
        expect(shape.contained).toBe(true);
        expect(shape.left).toBeCloseTo(16, 0);
        expect(shape.right).toBeCloseTo(16, 0);
        expect(shape.bar).toBeGreaterThanOrEqual(60);
        expect(shape.bar).toBeLessThanOrEqual(64);
        expect(shape.cta).toBeLessThanOrEqual(48);
        expect(shape.demoTop).toBeLessThan(height * 0.72);
        if (!dark) await page.locator(".theme").tap();
      }
    }
    await page.setViewportSize({ width: 393, height: 852 });
    const initial = await copy.boundingBox();
    await page.clock.install();
    await copy.tap();
    await expect(copy).toHaveAccessibleName(copiedLabel!);
    await expect(copy.locator(".copy-success svg")).toBeVisible();
    expect(await copy.boundingBox()).toEqual(initial);
    expect(await page.locator("body").getAttribute("data-test-clipboard")).toBe(
      origin + path(lang),
    );
    await page.clock.fastForward(1200);
    await copy.tap();
    await page.clock.fastForward(1000);
    await expect(copy.locator(".copy-success")).toBeVisible();
    await page.clock.fastForward(1000);
    await expect(copy).toHaveAccessibleName(originalLabel);
    await expect(page.locator("#notice")).toBeEmpty();
    expect(
      await page
        .locator("#notice")
        .evaluate((e) => getComputedStyle(e).position),
    ).not.toBe("fixed");
    await page.locator(".try").tap();
    await page.locator(".word").tap();
    await page.locator(".save").tap();
    await expect(page.locator(".save")).toHaveAttribute("aria-pressed", "true");
  });
}
test("denied Clipboard and audio playback", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("denied")) },
    });
    HTMLMediaElement.prototype.play = () =>
      Promise.reject(new Error("blocked"));
  });
  await page.goto("/zh-cn/");
  const dialog = page.waitForEvent("dialog").then(async (d) => {
    expect(d.message()).toContain("手动复制");
    expect(d.defaultValue()).toBe(origin + "/zh-cn/");
    await d.dismiss();
  });
  await page.locator(".copy").tap();
  await dialog;
  await expect(page.locator(".copy-success")).toBeHidden();
  await expect(page.locator("#notice")).toBeEmpty();
  await page.clock.install();
  await page.locator(".sound").tap();
  await expect(page.locator(".audio-feedback")).toContainText("无法播放");
  await page.clock.fastForward(6000);
  await expect(page.locator(".audio-feedback")).toBeEmpty();
});
test("phone visual samples", async ({ page, browserName }) => {
  await mkdir("reports/mobile-feedback", { recursive: true });
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const theme of ["dark", "light"]) {
    if (theme === "light") await page.locator(".theme").tap();
    await page.screenshot({
      path: `reports/mobile-feedback/${browserName}-${theme}.png`,
      animations: "disabled",
    });
  }
});
