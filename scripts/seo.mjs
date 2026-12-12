import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { load } from "cheerio";
import { chromium } from "@playwright/test";
import { serve } from "./server.mjs";
const origin = "https://lingotap.kakacn.com",
  site = await serve(),
  browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || "chrome",
  });
const titles = new Set(),
  descriptions = new Set(),
  contents = new Set(),
  pages = new Map(),
  assets = new Set();
const get = async (path) => {
  const res = await fetch(site.base + path);
  assert.equal(res.status, 200, path);
  return res.text();
};
try {
  const files = (await readdir("dist", { recursive: true })).filter((f) =>
    f.endsWith("index.html"),
  );
  for (const f of files) {
    const p = "/" + f.slice(0, -10),
      $ = load(await get(p));
    pages.set(p, $);
    for (const [set, value] of [
      [titles, $("title").text()],
      [descriptions, $("meta[name=description]").attr("content")],
      [contents, $("main").text()],
    ]) {
      assert(
        value?.trim() && !set.has(value),
        "Missing or duplicate at " + p + " " + value?.slice(0, 80),
      );
      set.add(value);
    }
    assert.equal($("h1").length, 1, p);
    assert.equal($("link[rel=canonical]").attr("href"), origin + p, p);
    assert.equal($("meta[name=robots]").attr("content"), "index, follow", p);
    assert($("html").attr("lang"));
    assert($('script[type="application/ld+json"]').length);
    $('script[type="application/ld+json"]').each((_, el) =>
      assert(JSON.parse($(el).text())["@graph"].length),
    );
    $("img").each((_, el) => {
      assert.notEqual($(el).attr("alt"), undefined);
      assert($(el).attr("width") && $(el).attr("height"));
      assets.add($(el).attr("src"));
    });
    assets.add(
      new URL($('meta[property="og:image"]').attr("content")).pathname,
    );
  }
  for (const [p, $] of pages) {
    const lang = $("html").attr("lang");
    const alts = $("link[hreflang]");
    assert.equal(
      alts.filter('[hreflang="' + lang + '"]').attr("href"),
      origin + p,
    );
    assert.equal(
      alts.filter("[hreflang=x-default]").attr("href"),
      alts.filter("[hreflang=en]").attr("href"),
    );
    alts.each((_, el) => {
      const u = new URL($(el).attr("href"));
      assert.equal(u.origin, origin);
      const other = pages.get(u.pathname);
      assert(other, "Missing alternate: " + u);
      assert.equal(
        other('link[hreflang="' + lang + '"]').attr("href"),
        origin + p,
      );
    });
    $("a[href]").each((_, el) => {
      const u = new URL($(el).attr("href"), origin + p);
      if (u.origin !== origin) {
        assert.equal($(el).attr("rel"), "noopener noreferrer", p + " " + u);
        return;
      }
      const other = pages.get(u.pathname);
      assert(other, p + " → " + u);
      if (u.hash)
        assert(
          other('[id="' + decodeURIComponent(u.hash.slice(1)) + '"]').length,
          p + " → " + u,
        );
    });
  }
  for (const asset of assets)
    assert.equal(
      (await fetch(site.base + asset, { method: "HEAD" })).status,
      200,
      asset,
    );
  const robots = await get("/robots.txt");
  assert(robots.includes("Allow: /"));
  assert(robots.includes(origin + "/sitemap-index.xml"));
  const sitemap = new Set();
  const index = load(await get("/sitemap-index.xml"), { xmlMode: true });
  for (const el of index("loc")) {
    const link = new URL(index(el).text());
    assert.equal(link.origin, origin);
    const xml = load(await get(link.pathname), { xmlMode: true });
    xml("url").each((_, e) => {
      const u = new URL(xml(e).find("loc").text());
      assert.equal(u.origin, origin);
      assert(
        xml(e)
          .find("lastmod")
          .text()
          .match(/^\d{4}-\d\d-\d\d/),
      );
      sitemap.add(u.pathname);
    });
  }
  assert.deepEqual(sitemap, new Set(pages.keys()));
  assert.equal((await fetch(site.base + "/missing-url/")).status, 404);
  const page = await browser.newPage();
  for (const width of [375, 820, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    for (const p of pages.keys()) {
      await page.goto(site.base + p);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "Overflow " + width + " " + p,
      );
    }
  }
  console.log(
    `PASS: ${pages.size} indexable pages, ${sitemap.size} sitemap URLs, ${assets.size} distinct image assets; all links, alternate clusters, metadata, JSON-LD and 3 widths per page passed.`,
  );
} finally {
  await browser.close();
  await site.close();
}
