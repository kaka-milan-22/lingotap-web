import { test, expect } from "@playwright/test";
test.use({ channel: "chrome" });

test("brand artwork follows native and forced dark rendering", async ({
  page,
}, info) => {
  await page.goto("/about/");
  if (await page.locator("#decline").isVisible())
    await page.locator("#decline").click();
  const icon = page.locator(
    '.profile-social a[data-event="x_profile_click"] svg',
  );
  for (const [width, height] of [
    [390, 844],
    [820, 1180],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    for (const dark of [false, true]) {
      await page.mouse.move(0, 0);
      const color = dark ? "rgb(228, 228, 231)" : "rgb(24, 24, 27)";
      for (const svg of await page.locator(".brand-glyph").all())
        await expect(svg).toHaveCSS("fill", color);
      await icon.hover();
      await expect(icon).toHaveCSS(
        "fill",
        dark ? "rgb(189, 229, 181)" : "rgb(22, 101, 52)",
      );
      await page.mouse.move(0, 0);
      await page.screenshot({
        path: info.outputPath(width + "-" + (dark ? "dark" : "light") + ".png"),
      });
      await page.locator(".theme").click();
    }
  }
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setAutoDarkModeOverride", { enabled: true });
  await page.screenshot({ path: info.outputPath("chromium-auto-dark.png") });
  await expect(icon).toBeVisible();
  await page.locator(".theme").click();
  await expect(icon).toHaveCSS("fill", "rgb(228, 228, 231)");
  await cdp.detach();
});
