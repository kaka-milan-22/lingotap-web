import { test, expect, devices } from "@playwright/test";
test.use({ channel: process.env.CHROME_CHANNEL || "chrome" });
const sizes = [
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
];
for (const [width, height] of sizes)
  test("layout " + width + "x" + height, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    for (const theme of ["dark", "light"]) {
      if (theme === "light") await page.locator(".theme").click();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
      await expect(
        page.locator(".ctas " + (width < 980 ? ".try" : ".install")),
      ).toBeVisible();
      await page.screenshot({
        path: `reports/screens/${width}x${height}-${theme}.png`,
      });
    }
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
test("reading demo, sound, save, navigation and FAQ under CSP", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await page.goto("/");
  await page.locator(".watch").click();
  await expect(page.locator(".demo-prompt")).toBeVisible();
  await page.locator(".word").press("Enter");
  await expect(page.locator(".example")).toBeVisible();
  await page.locator(".sound").click();
  await expect
    .poll(() =>
      page
        .locator("audio")
        .evaluate((el) => (el as HTMLAudioElement).currentTime),
    )
    .toBeGreaterThan(0);
  await page.locator(".save").click();
  await expect(page.locator(".save")).toHaveText("Word saved");
  await page.locator(".word").press("Escape");
  await expect(page.locator(".meaning")).toBeHidden();
  await page.locator(".wide-nav").getByText("FAQ").click();
  await page.locator(".faqs summary").first().click();
  await expect(page.locator(".faqs details").first()).toHaveAttribute(
    "open",
    "",
  );
  await page.locator(".header-lang summary").click();
  await page.locator(".header-lang").getByText("简体中文").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  expect(errors).toEqual([]);
});
test("touch installation alternatives and menu", async ({ browser }) => {
  const context = await browser.newContext({
    ...devices["iPad Pro 11"],
    viewport: { width: 1194, height: 834 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4389/");
  await expect(page.locator(".ctas .install")).toBeHidden();
  await page.locator(".copy").tap();
  await expect(page.locator(".copy .copy-success")).toHaveText("Copied!");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "https://lingotap.kakacn.com/",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".mobile-menu>summary").tap();
  await page.locator(".mobile-menu").getByText("Guides", { exact: true }).tap();
  await expect(page).toHaveURL(/guides\/$/);
  await context.close();
});
test("static content without JavaScript, store attribution, custom 404", async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("http://127.0.0.1:4389/");
  await expect(page.locator(".faqs details")).toHaveCount(7);
  for (const c of await page.locator("[data-event=chrome_store_click]").all()) {
    const u = new URL((await c.getAttribute("href"))!);
    expect(u.searchParams.get("utm_content")).toBe(
      await c.getAttribute("data-position"),
    );
  }
  const res = await page.goto("http://127.0.0.1:4389/missing-test/");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Page not found");
  await page.close();
});
test("WCAG automated checks in both themes", async ({ page }) => {
  const { default: AxeBuilder } = await import("@axe-core/playwright");
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (let i = 0; i < 2; i++) {
      await page.locator(".theme").click();
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
    }
  }
});

test("localized desktop navigation at breakpoints", async ({ page }) => {
  for (const lang of ["en", "fr", "it", "es", "zh-cn", "zh-tw", "ko", "ja"]) {
    await page.goto(lang === "en" ? "/" : "/" + lang + "/");
    for (const width of [980, 1024, 1120, 3840]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        lang + " " + width,
      ).toBeTruthy();
      const brand = await page.locator(".bar>.brand").boundingBox(),
        nav = await page.locator(".wide-nav").boundingBox(),
        actions = await page.locator(".actions").boundingBox();
      expect(brand!.x + brand!.width).toBeLessThanOrEqual(nav!.x + 1);
      expect(nav!.x + nav!.width).toBeLessThanOrEqual(actions!.x + 1);
    }
  }
});
test("sharing and developer profile links", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const slug = "/guides/how-to-use-lingotap/";
  await page.goto(slug);
  const x = new URL(
    (await page.locator("[data-event=share_on_x]").getAttribute("href"))!,
  );
  expect(x.searchParams.get("text")).toBe(
    await page.locator("h1").textContent(),
  );
  expect(x.searchParams.get("url")).toBe("https://lingotap.kakacn.com" + slug);
  await page.getByRole("button", { name: "Copy link" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    x.searchParams.get("url"),
  );
  await page.locator("footer").getByText("About Kaka").click();
  await expect(page.locator("h1")).toHaveText("Hi, I'm Kaka.");
  await expect(
    page.getByRole("link", { name: "AnB", exact: true }),
  ).toHaveAttribute("href", "https://github.com/kaka-milan-22/AnB");
});
