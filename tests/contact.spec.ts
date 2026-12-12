import { expect, test } from "@playwright/test";
import { email, langs, mailto, path, profile, repo, x } from "../src/lib/site";

test.use({ channel: process.env.CHROME_CHANNEL || "chrome" });

for (const lang of langs) {
  test(
    "localized contact routes and native email links · " + lang,
    async ({ page }) => {
      await page.goto(path(lang, "about"));
      const social = page.locator(".profile-social a");
      await expect(social).toHaveCount(3);
      await expect(social.last()).toHaveAttribute("href", mailto);
      await expect(social.last().locator("svg")).toBeVisible();
      const schema = async () =>
        JSON.parse(
          await page
            .locator('script[type="application/ld+json"]')
            .first()
            .innerText(),
        )["@graph"] as Record<string, unknown>[];
      expect((await schema()).find((n) => n["@type"] === "Person")?.email).toBe(
        email,
      );
      await page.goto(path(lang, "privacy"));
      await expect(
        page.locator("article a").filter({ hasText: email }),
      ).toHaveAttribute("href", mailto);
      await page.locator('article a[href$="/contact/"]').click();
      expect(new URL(page.url()).pathname).toBe(path(lang, "contact"));
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      expect(
        (await schema()).find((n) => n["@type"] === "ContactPage")?.inLanguage,
      ).toBe(lang);
      for (const href of [
        mailto,
        profile,
        x,
        repo + "/issues",
        repo + "/issues/new?title=Feature+request",
      ])
        await expect(
          page
            .locator("article")
            .locator("a")
            .filter({ visible: true })
            .evaluateAll((els) =>
              els.map((el) => (el as HTMLAnchorElement).getAttribute("href")),
            ),
        ).resolves.toContain(href);
      await expect(page.locator('footer a[href^="mailto:"]')).toHaveAttribute(
        "href",
        mailto,
      );
      for (const width of [375, 820, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        for (let i = 0; i < 2; i++) {
          expect(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
          ).toBe(true);
          await page.locator(".theme").click();
        }
      }
    },
  );
}

test("consented analytics excludes native email clicks", async ({ page }) => {
  // Suppress the OS protocol handler before the site's analytics listeners run.
  // Keep propagation intact so a leaked outbound analytics event still fails.
  await page.addInitScript(() => {
    window.addEventListener(
      "click",
      (event) => {
        if (
          event.target instanceof Element &&
          event.target.closest('a[href^="mailto:"]')
        ) {
          event.preventDefault();
        }
      },
      { capture: true },
    );
  });
  // Inject the optional build-time configuration into this local response only.
  await page.route("**/contact/", async (route) => {
    const response = await route.fetch();
    const html = (await response.text()).replace(
      / data-ga(="[^"]*")?(?=[ >])/,
      ' data-ga="G-TEST123"',
    );
    const fixture = html.includes('id="allow"')
      ? html
      : html.replace(
          "</body>",
          '<aside class="consent" hidden><button id="allow">Allow</button></aside></body>',
        );
    await route.fulfill({ response, body: fixture });
  });
  await page.route("https://www.googletagmanager.com/**", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: 'window.addEventListener("click",e=>{ const a=e.target.closest("a"); if(a) gtag("event","outbound",{link_url:a.href,link_text:a.innerText}); },true); document.body.dataset.tagReady="true";',
    }),
  );
  await page.goto("/contact/");
  await page.locator("#allow").click();
  await expect(page.locator("body")).toHaveAttribute("data-tag-ready", "true");
  await page.locator('article a[href^="mailto:"]').first().click();
  await page.locator(".theme").click();
  const events = await page.evaluate(() =>
    JSON.stringify(Reflect.get(window, "dataLayer")),
  );
  expect(events).toContain("theme_change");
  expect(events).not.toContain("mailto:");
  expect(events).not.toContain(email);
  expect(events).not.toContain("outbound");
});
