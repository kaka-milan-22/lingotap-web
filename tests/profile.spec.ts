import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test.use({ channel: process.env.CHROME_CHANNEL || "chrome" });
const sizes = [
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
  [3840, 2160],
];
for (const lang of ["en", "zh-cn", "zh-tw", "ja", "ko", "es", "fr", "it"]) {
  test("profile layouts and themes · " + lang, async ({ page }) => {
    await page.goto((lang === "en" ? "" : "/" + lang) + "/about/");
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      for (const dark of [true, false]) {
        await expect(page.locator("body")).toHaveCSS(
          "background-color",
          dark ? "rgb(22, 24, 28)" : "rgb(250, 251, 252)",
        );
        const layout = await page.evaluate(() => {
          const avatar = document
            .querySelector(".profile-avatar")!
            .getBoundingClientRect();
          const cards = [...document.querySelectorAll(".project-card")];
          return {
            cols: getComputedStyle(
              document.querySelector(".project-grid")!,
            ).gridTemplateColumns.split(" ").length,
            valid:
              cards.length === 5 &&
              avatar.width === avatar.height &&
              avatar.width >= 88 &&
              avatar.width <= 112 &&
              cards.every((el) => el.scrollWidth <= el.clientWidth + 1) &&
              document.documentElement.scrollWidth <= innerWidth &&
              [...document.querySelectorAll(".profile-social a")].every(
                (a) => a.getBoundingClientRect().height >= 44,
              ),
          };
        });
        expect(layout).toEqual({ cols: width < 640 ? 1 : 2, valid: true });
        await page.locator(".theme").click();
      }
    }
  });
}
test("project cards support keyboard, hover and reduced motion", async ({
  page,
}) => {
  await page.goto("/about/");
  const card = page
    .getByRole("link", { name: "LingoTap", exact: true })
    .and(page.locator(".project-card"));
  await page.locator(".profile-social a").last().focus();
  await page.keyboard.press("Tab");
  await expect(card).toBeFocused();
  await expect(card).toHaveCSS("outline-style", "solid");
  await card.hover();
  await expect(card).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(card).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, -2)");
});
test("accessible contrast on all page templates", async ({ page }) => {
  for (const url of [
    "/",
    "/about/",
    "/guides/",
    "/guides/how-to-use-lingotap/",
    "/changelog/",
    "/privacy/",
    "/contact/",
    "/missing-ui-test/",
  ]) {
    await page.goto(url);
    for (let i = 0; i < 2; i++) {
      const results = await new AxeBuilder({ page })
        .withRules(["color-contrast"])
        .analyze();
      expect(
        results.violations.map((v) => v.nodes.map((n) => n.target)),
        url,
      ).toEqual([]);
      await page.locator(".theme").click();
    }
  }
});
