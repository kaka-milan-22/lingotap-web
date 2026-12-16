import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { langs, path } from "../src/lib/site";
import { cloudProviders, guideSlugs, keyUrls, providers } from "../src/lib/providers";

const screens = [
  [375, 812],
  [390, 844],
  [393, 852],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [1440, 900],
  [1920, 1080],
];
for (const lang of langs) {
  test(lang + " · provider FAQ, guides and themes", async ({ page }) => {
    test.setTimeout(90000);
    const ui = JSON.parse(
      readFileSync("src/lib/locales/" + lang + ".json", "utf8"),
    ).apiGuides;
    const external: string[] = [];
    await page.route(/^https?:\/\/(?!127\.0\.0\.1:4389\/)/, (route) => {
      external.push(route.request().url());
      return route.abort();
    });
    expect((await page.goto(path(lang, "byok-translator")))?.status()).toBe(
      200,
    );
    if (await page.locator("#decline").isVisible())
      await page.locator("#decline").click();
    const faq = page.locator("[data-api-faq]");
    await expect(faq).toHaveCount(10);
    for (const [i, item] of (await faq.all()).entries()) {
      await expect(item.locator("summary")).toContainText(ui.faq[i].question);
      await item.locator("summary").click();
      await expect(item.locator("p")).toHaveText(ui.faq[i].answer);
      await item.locator("summary").click();
      await expect(item.locator("p")).toBeHidden();
    }
    for (const provider of providers) {
      const slug = guideSlugs[provider];
      const url = path(lang, slug);
      await expect(
        page.locator('#providers [data-provider="' + provider + '"]'),
      ).toHaveAttribute("href", url);
      if (provider === "custom") continue;
      const links = page.locator('details[data-provider="' + provider + '"] a');
      await expect(links.first()).toHaveAttribute("href", keyUrls[provider]);
      await expect(links.last()).toHaveAttribute("href", url);
    }
    for (const provider of ["openai", "claude"] as const) {
      const slug = guideSlugs[provider];
      expect((await page.goto(path(lang, slug)))?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator(".key-button")).toHaveAttribute(
        "href",
        keyUrls[provider],
      );
      await expect(page.locator(".api-article ol")).toHaveCount(2);
      await expect(page.locator("main input")).toHaveCount(0);
      for (const a of await page.locator(".api-toc a").all()) {
        const id = (await a.getAttribute("href"))!.slice(1);
        expect(
          await page.evaluate((id) => !!document.getElementById(id), id),
        ).toBe(true);
      }
      for (const [width, height] of screens) {
        await page.setViewportSize({ width, height });
        for (const theme of ["light", "dark"]) {
          if (
            ((await page.locator("html").getAttribute("data-theme")) ??
              "light") !== theme
          )
            await page.locator(".theme").click();
          expect(
            await page.evaluate(
              () =>
                document.documentElement.scrollWidth <= innerWidth &&
                [
                  ...document.querySelectorAll(
                    "main h1,main h2,main a.key-button",
                  ),
                ].every((e) => e.scrollWidth <= e.clientWidth + 1),
            ),
          ).toBe(true);
        }
      }
      const next = langs[(langs.indexOf(lang) + 1) % langs.length];
      await page.locator(".header-lang summary").click();
      await page.locator('.header-lang a[lang="' + next + '"]').click();
      await expect(page).toHaveURL(new RegExp(path(next, slug) + "$"));
    }
    await page.setViewportSize({width:375,height:812});
    await page.goto(path(lang, guideSlugs.custom));
    await expect(page.locator("main")).toContainText("Chrome Local AI");
    expect(cloudProviders).toHaveLength(8);
    for (const {keys,model} of cloudProviders) {
      await expect(page.locator('main a[href="'+keys+'"]')).toHaveAttribute("rel",/noreferrer/);
      await expect(page.locator("main")).toContainText(model);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    expect(external).toEqual([]);
  });
}
