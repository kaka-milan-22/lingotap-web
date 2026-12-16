import { test, expect } from "@playwright/test";
test.use({ channel: process.env.CHROME_CHANNEL || "chrome" });
test("read from a topic path, change language, follow an attributed CTA", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .locator("main")
    .getByRole("link", { name: "English for developers" })
    .click();
  await page
    .getByRole("link", {
      name: "Read Kubernetes documentation through actors and state changes",
    })
    .click();
  await page.locator(".header-lang summary").click();
  await page.locator(".header-lang").getByText("简体中文").click();
  await expect(page).toHaveURL(
    /zh-cn\/guides\/read-kubernetes-documentation-in-english\/$/,
  );
  await expect(page.locator("main h1")).toContainText("Kubernetes");
  const cta = page.locator('[data-position="article_bottom"]');
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute(
    "href",
    /utm_campaign=guides&utm_content=read-kubernetes-documentation-in-english$/,
  );
  await page.locator(".theme").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(cta).toBeHidden();
  await expect(page.locator(".guide-mobile a")).toBeVisible();
  await page.locator(".guide-mobile a").click();
  await expect(page).toHaveURL(/zh-cn\/#demo$/);
});
test("guide renders before scripting and without analytics configuration", async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(
    "http://127.0.0.1:4389/guides/english-for-remote-software-engineers/",
  );
  await expect(
    page.getByRole("heading", { name: "Repair a vague update" }),
  ).toBeVisible();
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /english-for-remote-software-engineers.jpg$/,
  );
  await page.close();
});
