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
  target: string,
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
