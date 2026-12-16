import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { langs, landingSlugs, names } from "../src/lib/site";
import { guideSlugs } from "../src/lib/providers";

test("eight UI catalogs and a complete Thai guide collection", () => {
  expect([...langs].sort()).toEqual([
    "en",
    "es",
    "fr",
    "it",
    "ja",
    "ko",
    "th",
    "zh-CN",
  ]);
  expect(names.th).toBe("ไทย");
  const catalog = (lang: string) =>
    JSON.parse(readFileSync("src/lib/locales/" + lang + ".json", "utf8"));
  const shape = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(shape);
    if (value && typeof value === "object")
      return Object.fromEntries(
        Object.entries(value).map(([k, v]) => [k, shape(v)]),
      );
    return typeof value === "string" && value.trim() ? "text" : null;
  };
  for (const lang of langs)
    expect(shape(catalog(lang))).toEqual(shape(catalog("en")));
  expect(readdirSync("src/content/guides/th").sort()).toEqual(
    readdirSync("src/content/guides/en").sort(),
  );
});

test("retired locale redirects every old route to Simplified Chinese with query intact", async ({
  request,
}) => {
  const slugs = [
    "",
    ...landingSlugs,
    "about",
    "privacy",
    "changelog",
    "contact",
    "guides",
    ...Object.values(guideSlugs),
  ];
  for (const locale of ["zh-tw", "zh-TW"]) {
    for (const slug of slugs) {
      const suffix = (slug ? slug + "/" : "") + "?utm_source=test";
      const response = await request.get("/" + locale + "/" + suffix, {
        maxRedirects: 0,
      });
      expect(response.status()).toBe(301);
      expect(response.headers().location).toBe("/zh-cn/" + suffix);
      expect((await request.get(response.headers().location)).status()).toBe(
        200,
      );
    }
  }
});

test("switch a guide to Thai without changing the slug", async ({ page }) => {
  const slug = "/guides/learn-english-reading-github/";
  await page.goto(slug);
  await page.locator(".header-lang summary").click();
  await page.locator('.header-lang a[lang="th"]').click();
  await expect(page).toHaveURL("/th" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
  await expect(page.locator("h1")).toContainText("ฝึกอ่าน");
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
    "content",
    "th_TH",
  );
});
