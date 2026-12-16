import { test, expect } from "@playwright/test";
import { attribution, campaigns } from "../src/lib/attribution";
test.use({ channel: "chrome" });

test("only registered campaign tuples and safe referring origins reach analytics", () => {
  for (const [source, medium, name] of campaigns) {
    const page =
      "https://lingotap.kakacn.com/?" +
      new URLSearchParams({
        utm_source: source,
        utm_medium: medium,
        utm_campaign: name,
      });
    expect(attribution(page, "")).toEqual({
      page_referrer: "",
      campaign_source: source,
      campaign_medium: medium,
      campaign_name: name,
    });
  }
  expect(
    attribution(
      "https://lingotap.kakacn.com/?utm_source=private%40example.com",
      "https://www.google.com/search?q=private",
    ),
  ).toEqual({ page_referrer: "https://www.google.com/" });
  expect(
    attribution(
      "https://lingotap.kakacn.com/",
      "https://not-google.com/private",
    ),
  ).toEqual({ page_referrer: "" });
});

async function installMockTag(
  page: import("@playwright/test").Page,
  target: string | RegExp,
) {
  let loads = 0;
  await page.route("https://www.googletagmanager.com/**", (route) => {
    loads++;
    return route.fulfill({
      contentType: "application/javascript",
      body: "document.body.dataset.testTag='ready'",
    });
  });
  await page.route(target, async (route) => {
    const r = await route.fetch();
    let body = (await r.text()).replace(
      / data-ga(="[^"]*")?(?=[ >])/,
      ' data-ga="G-TEST123"',
    );
    if (!body.includes('id="allow"'))
      body = body.replace(
        "</body>",
        '<aside class="consent" hidden><button id="allow">Allow</button><button id="decline">Decline</button></aside></body>',
      );
    await route.fulfill({ response: r, body });
  });
  return () => loads;
}
test("consent gates the tag and guide CTA attribution is sent once", async ({
  page,
}) => {
  const loads = await installMockTag(page, "**/guides/how-to-use-lingotap/**");
  await page.goto(
    "/guides/how-to-use-lingotap/?utm_source=github&utm_medium=referral&utm_campaign=lingotap_readme&unrelated=private_sample",
  );
  expect(loads()).toBe(0);
  await page.locator("#allow").click();
  await expect(page.locator("body")).toHaveAttribute("data-test-tag", "ready");
  await page.locator('a[data-position="article_bottom"]').evaluate((el) => {
    el.addEventListener("click", (e) => e.preventDefault(), { once: true });
    (el as HTMLElement).click();
  });
  const commands = await page.evaluate(() =>
    (Reflect.get(window, "dataLayer") as Array<ArrayLike<unknown>>).map(
      (entry) => Array.from(entry),
    ),
  );
  expect(commands.filter((c) => c[0] === "config")).toHaveLength(1);
  expect(commands.find((c) => c[0] === "config")?.[2]).toMatchObject({
    campaign_source: "github",
    campaign_medium: "referral",
    campaign_name: "lingotap_readme",
  });
  for (const event of ["guide_view", "guide_cta_click", "chrome_store_click"])
    expect(commands.filter((c) => c[1] === event)).toHaveLength(1);
  expect(JSON.stringify(commands)).not.toContain("private_sample");
  expect(loads()).toBe(1);
});

test("declining analytics sends no page or event requests", async ({
  page,
}) => {
  const loads = await installMockTag(page, "**/");
  await page.goto("/");
  await page.locator("#decline").click();
  await page.locator(".word").click();
  await page.locator(".save").click();
  expect(loads()).toBe(0);
  expect(await page.evaluate(() => Reflect.has(window, "dataLayer"))).toBe(
    false,
  );
});
test("consented mobile demo and referral clicks use fixed event names", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await installMockTag(page, "**/");
  await page.goto("/");
  await page.locator("#allow").click();
  await page.locator(".copy").click();
  await page.locator(".try").click();
  await page.locator(".word").click();
  await page.locator(".save").click();
  await page.locator(".save").click();
  await page.locator(".save").click();
  await page
    .locator('[data-event="github_repository_click"]')
    .first()
    .evaluate((el) => {
      el.addEventListener("click", (e) => e.preventDefault(), { once: true });
      (el as HTMLElement).click();
    });
  const events = await page.evaluate(() =>
    (Reflect.get(window, "dataLayer") as Array<ArrayLike<unknown>>).map(
      (e) => e[1],
    ),
  );
  for (const event of [
    "copy_desktop_link",
    "demo_start",
    "demo_complete",
    "github_click",
    "github_repository_click",
  ])
    expect(events.filter((e) => e === event)).toHaveLength(1);
});

test("provider analytics sends fixed fields once per interaction", async ({
  page,
}) => {
  await installMockTag(
    page,
    /http:\/\/127\.0\.0\.1:4389\/(?:guides\/how-to-get-.*|byok-translator\/|$)/,
  );
  await page.route("https://www.googletagmanager.com/**", (route) =>
    route.fulfill({ contentType: "text/javascript", body: "" }),
  );
  const events = () =>
    page.evaluate(() =>
      (Reflect.get(window, "dataLayer") as Array<ArrayLike<unknown>>)
        .map((e) => Array.from(e))
        .filter((e) => e[0] === "event"),
    );
  for (const provider of ["openai", "claude"]) {
    await page.goto(
      "/guides/how-to-get-" + provider + "-api-key/?unused=private_sample",
    );
    if (await page.locator("#allow").isVisible())
      await page.locator("#allow").click();
    await page.locator(".key-button").evaluate((el) => {
      el.addEventListener("click", (e) => e.preventDefault(), { once: true });
      (el as HTMLAnchorElement).click();
    });
    const list = await events();
    for (const name of [
      provider + "_api_guide_view",
      provider + "_api_key_click",
    ]) {
      const hits = list.filter((e) => e[1] === name);
      expect(hits).toHaveLength(1);
      expect(hits[0][2]).toEqual({
        provider,
        language: "en",
        page_path: "/guides/how-to-get-" + provider + "-api-key/",
        cta_location: "article",
      });
    }
  }
  await page.goto("/byok-translator/");
  const item = page.locator('details[data-provider="openai"]');
  await item.locator("summary").click();
  await item.locator("summary").click();
  await page.locator('#providers [data-provider="openai"]').evaluate((el) => {
    el.addEventListener("click", (e) => e.preventDefault(), { once: true });
    (el as HTMLAnchorElement).click();
  });
  const list = await events();
  for (const name of ["provider_setup_click", "api_faq_expand"])
    expect(list.filter((e) => e[1] === name)).toHaveLength(1);
});

import { landingSlugs, langs, path } from "../src/lib/site";
for (const lang of langs) {
  test(
    lang + " landing pages link to the store and attribute each click once",
    async ({ page }) => {
      await installMockTag(page, /127\.0\.0\.1:4389\/.*\/$/);
      for (const slug of landingSlugs) {
        await page.goto(path(lang, slug));
        if (await page.locator("#allow").isVisible())
          await page.locator("#allow").click();
        await expect(page.locator(".lead img")).toHaveJSProperty(
          "complete",
          true,
        );
        expect(
          await page
            .locator(".lead img")
            .evaluate((el) => (el as HTMLImageElement).naturalWidth),
        ).toBeGreaterThan(0);
        await expect(page.locator(".practice li")).toHaveCount(3);
        for (const width of [375, 1440]) {
          await page.setViewportSize({ width, height: 850 });
          const link = page.locator(
            "main [data-event=chrome_store_click]:visible",
          );
          await expect(link).toHaveCount(1);
          await expect(link).toHaveAttribute(
            "href",
            new RegExp("utm_content=" + slug + "$"),
          );
          await link.evaluate((el) =>
            el.addEventListener("click", (e) => e.preventDefault(), {
              once: true,
            }),
          );
          await link.click();
        }
        const clicks = await page.evaluate(() =>
          Reflect.get(window, "dataLayer")
            .filter((e: string[]) => e[1] === "chrome_store_click")
            .map((e: unknown[]) => e[2]),
        );
        expect(clicks).toEqual(
          Array(2).fill({
            page_path: path(lang, slug),
            language: lang,
            landing_slug: slug,
            cta_location: slug,
          }),
        );
      }
    },
  );
}
