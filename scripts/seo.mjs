// Audit HTML returned over HTTP. Production is read-only; local runs use the same checks.
import { readdir, mkdir, writeFile } from "node:fs/promises";
import { load } from "cheerio";
import { chromium } from "@playwright/test";
import { serve } from "./server.mjs";
const origin = "https://lingotap.kakacn.com";
const live = process.argv.includes("--production");
const site = live ? { base: origin, close: async () => {} } : await serve();
const report = {
  environment: live ? "production" : "local build",
  checkedAt: new Date().toISOString(),
  totalPages: 0,
  indexablePages: 0,
  pagesPerLanguage: {},
  totalGuides: 0,
  maximumClickDepth: 0,
  brokenLinks: [],
  orphanPages: [],
  duplicateMetadata: [],
  structuredDataErrors: [],
  warnings: [],
  errors: [],
  externalChecks: [],
  redirectChecks: [],
  pages: [],
};
const pages = new Map(),
  edges = new Map(),
  assets = new Set(),
  external = new Set(),
  seen = new Map(),
  sitemap = new Set();
const tags = ["en", "zh-CN", "zh-TW", "ja", "ko", "es", "fr", "it"];
const check = (ok, msg) => {
  if (!ok) report.errors.push(msg);
};
const schemaCheck = (ok, msg) => {
  if (!ok) report.structuredDataErrors.push(msg);
};
const expectedLang = (p) =>
  tags.find((l) => p.startsWith("/" + l.toLowerCase() + "/")) || "en";
const get = (p, options = {}) =>
  fetch(site.base + p, {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
    ...options,
  });
async function batch(items, fn, limit = 6) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (queue.length) {
        const item = queue.shift();
        try {
          await fn(item);
        } catch (e) {
          report.errors.push(item + " " + e.message);
        }
      }
    }),
  );
}
function unique(type, value, p) {
  const key = type + "|" + value;
  if (seen.has(key)) report.duplicateMetadata.push([type, seen.get(key), p]);
  else seen.set(key, p);
}
async function inspect(p) {
  const r = await get(p);
  check(r.status === 200, p + " HTTP " + r.status);
  check(
    !/noindex|none/i.test(r.headers.get("x-robots-tag") || ""),
    p + " X-Robots-Tag",
  );
  const $ = load(await r.text());
  pages.set(p, $);
  const lang = $("html").attr("lang"),
    url = origin + p;
  report.pagesPerLanguage[lang] = (report.pagesPerLanguage[lang] || 0) + 1;
  const title = $("title").text(),
    description = $('meta[name="description"]').attr("content"),
    h1 = $("h1").text().trim();
  for (const [type, val] of [
    ["title", title],
    ["description", description],
    ["main", $("main").text().trim()],
  ]) {
    check(val, p + " missing " + type);
    unique(type, val, p);
  }
  check(lang === expectedLang(p), p + " HTML lang");
  check($("h1").length === 1 && h1, p + " H1");
  const levels = $("main h1,main h2,main h3")
    .map((_, e) => Number(e.tagName[1]))
    .get();
  check(
    !levels.some((n, i) => i && n > levels[i - 1] + 1),
    p + " heading hierarchy",
  );
  check(
    $("link[rel=canonical]").length === 1 &&
      $("link[rel=canonical]").attr("href") === url,
    p + " canonical",
  );
  check(
    $("meta[name=robots]").attr("content")?.includes("index") &&
      !/noindex|none/.test($("meta[name=robots]").attr("content")),
    p + " robots meta",
  );
  for (const [sel, val] of [
    ['[property="og:url"]', url],
    ['[property="og:title"]', title],
    ['[property="og:description"]', description],
    ['[name="twitter:title"]', title],
    ['[name="twitter:card"]', "summary_large_image"],
  ])
    check($(sel).attr("content") === val, p + " " + sel);
  check(
    $('[property="og:locale"]')
      .attr("content")
      ?.startsWith(lang.replace("-", "_")),
    p + " og:locale",
  );
  const image = $('[property="og:image"]').attr("content");
  check(
    image?.startsWith(origin + "/") &&
      image === $('[name="twitter:image"]').attr("content"),
    p + " share image",
  );
  if (image) assets.add(new URL(image).pathname);
  $("img").each((_, e) => {
    const el = $(e);
    check(el.is("[alt][width][height]"), p + " image dimensions/alt");
    if (el.is(".alps,.spread img,.profile-avatar"))
      check(el.attr("alt")?.trim(), p + " informative alt");
    assets.add(el.attr("src"));
  });
  const graph = $('script[type="application/ld+json"]')
    .toArray()
    .flatMap((e) => JSON.parse($(e).text())["@graph"] || []);
  const node = (t) => graph.find((n) => n["@type"] === t);
  schemaCheck(
    node("WebPage")?.url === url ||
      node("CollectionPage")?.url === url ||
      node("ContactPage")?.url === url,
    p + " WebPage",
  );
  if (p !== "/" && p !== "/" + lang.toLowerCase() + "/") {
    const crumbs = node("BreadcrumbList")?.itemListElement;
    schemaCheck(
      crumbs?.at(-1)?.item === url && $("nav.crumbs a").length,
      p + " breadcrumb",
    );
  }
  const article = node("Article");
  const articlePath = /\/guides\/(?!developer-english\/)[^/]+\/$/.test(p);
  schemaCheck(Boolean(article) === articlePath, p + " Article route/type");
  if (articlePath && !live) {
    check(
      image ===
        origin + "/media/guides/" + lang + "/" + p.split("/").at(-2) + ".jpg",
      p + " guide image mapping",
    );
    const related = $(".prose a.related").filter((_, e) =>
      $(e).attr("href")?.includes("/guides/"),
    );
    check(
      related.length >= 3 && related.length <= 5,
      p + " related guide count",
    );
    check(
      related
        .toArray()
        .every(
          (e) =>
            expectedLang(new URL($(e).attr("href"), url).pathname) === lang,
        ),
      p + " cross-language recommendation",
    );
    const cta = $('[data-position="article_bottom"]');
    const dest = new URL(cta.attr("href") || url);
    check(
      dest.hostname === "chromewebstore.google.com" &&
        dest.searchParams.get("utm_campaign") === "guides" &&
        dest.searchParams.get("utm_content") === p.split("/").at(-2),
      p + " guide conversion URL",
    );
  }
  if (!live && node("ItemList")) {
    for (const item of node("ItemList").itemListElement) {
      schemaCheck(
        $("main a")
          .toArray()
          .some((e) => new URL($(e).attr("href"), url).href === item.url),
        p + " invisible list item " + item.url,
      );
    }
  }
  $("img[srcset]").each((_, e) => {
    for (const part of $(e).attr("srcset").split(","))
      assets.add(part.trim().split(/\s+/)[0]);
  });
  if (article) {
    report.totalGuides++;
    for (const key of [
      "headline",
      "description",
      "dateModified",
      "image",
      "inLanguage",
      "mainEntityOfPage",
    ])
      schemaCheck(article[key], p + " Article." + key);
    schemaCheck(
      article.headline === h1 &&
        article.inLanguage === lang &&
        article.image === image &&
        article.mainEntityOfPage === url,
      p + " Article mismatch",
    );
    const valid = (s) =>
      /^\d{4}-\d\d-\d\d$/.test(s) &&
      !Number.isNaN(Date.parse(s)) &&
      new Date(s).toISOString().slice(0, 10) === s &&
      s <= new Date().toISOString().slice(0, 10);
    schemaCheck(valid(article.dateModified), p + " invalid dateModified");
    if (article.datePublished)
      schemaCheck(
        valid(article.datePublished) &&
          article.datePublished <= article.dateModified,
        p + " invalid datePublished",
      );
    else if (live)
      report.warnings.push(p + " published page has no datePublished");
    else if ($("[data-first-publication-pending]").length === 0)
      schemaCheck(false, p + " missing publication state");
    else
      report.warnings.push(p + " awaiting first production publication date");
    if (!article.author)
      report.warnings.push(p + " no confirmed author byline");
  }
  if (/\/guides\/(developer-english\/)?$/.test(p)) {
    if (live && !node("CollectionPage"))
      report.warnings.push(p + " lacks CollectionPage");
    else
      schemaCheck(
        node("CollectionPage") && node("ItemList")?.itemListElement?.length > 0,
        p + " collection/list",
      );
  }
  const out = new Set();
  edges.set(p, out);
  for (const el of $("a[href]").toArray()) {
    const u = new URL($(el).attr("href"), url);
    if (u.protocol === "mailto:") {
      check(
        /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(u.pathname),
        p + " mailto address",
      );
      continue;
    }
    if (u.origin === origin) {
      out.add(u.pathname);
      continue;
    }
    check(
      !/localhost|\.pages\.dev$/.test(u.hostname),
      p + " unintended destination",
    );
    check(
      $(el).attr("rel")?.includes("noopener") &&
        $(el).attr("rel")?.includes("noreferrer"),
      p + " external rel",
    );
    if (u.hostname === "x.com" && u.pathname === "/intent/post") u.search = "";
    if (u.hostname === "chromewebstore.google.com") u.search = "";
    external.add(u.href);
  }
  report.pages.push({
    path: p,
    lang,
    title,
    h1,
    status: r.status,
    type: article
      ? "Article"
      : node("CollectionPage")
        ? "CollectionPage"
        : node("ContactPage")
          ? "ContactPage"
          : "WebPage",
  });
}
let browser;
try {
  const robots = await get("/robots.txt", {
    headers: { "User-Agent": "Googlebot" },
  });
  const rules = await robots.text();
  check(
    robots.status === 200 &&
      rules.includes("Allow: /") &&
      rules.includes(origin + "/sitemap-index.xml") &&
      !/^Disallow:\s*\/\s*$/im.test(rules),
    "robots.txt",
  );
  const index = await get("/sitemap-index.xml");
  check(
    index.status === 200 && /xml/i.test(index.headers.get("content-type")),
    "sitemap index status/MIME",
  );
  for (const el of load(await index.text(), { xmlMode: true })(
    "loc",
  ).toArray()) {
    const u = new URL(el.children[0].data);
    check(u.origin === origin, "sitemap host");
    const response = await get(u.pathname);
    check(
      response.status === 200 &&
        /xml/i.test(response.headers.get("content-type")),
      "sitemap child status/MIME",
    );
    const xml = load(await response.text(), { xmlMode: true });
    xml("url").each((_, e) => {
      const u = new URL(xml(e).find("loc").text());
      check(
        u.origin === origin &&
          u.href === origin + u.pathname &&
          u.pathname.endsWith("/") &&
          !sitemap.has(u.pathname),
        "invalid sitemap URL " + u,
      );
      check(
        /^\d{4}-\d\d-\d\d/.test(xml(e).find("lastmod").text()),
        "missing lastmod " + u,
      );
      sitemap.add(u.pathname);
    });
  }
  const paths = live
    ? [...sitemap]
    : (await readdir("dist", { recursive: true }))
        .filter((f) => f.endsWith("index.html"))
        .map((f) => "/" + f.slice(0, -10));
  check(
    paths.length === sitemap.size && paths.every((p) => sitemap.has(p)),
    "sitemap differs from generated routes",
  );
  await batch(paths, inspect);
  report.indexablePages = pages.size;
  report.totalPages = pages.size + 1;
  for (const [p, $] of pages) {
    const lang = expectedLang(p),
      self = origin + p;
    const suffix = lang === "en" ? p : p.slice(lang.length + 1);
    const translatedPath = (code) =>
      (code === "en" || code === "x-default" ? "" : "/" + code.toLowerCase()) +
      suffix;
    const expected = tags.filter((code) => pages.has(translatedPath(code)));
    const alt = new Map(
      $("link[hreflang]")
        .toArray()
        .map((e) => [$(e).attr("hreflang"), $(e).attr("href")]),
    );
    check(
      alt.size === expected.length + 1 &&
        expected.every((l) => alt.has(l)) &&
        alt.get(lang) === self &&
        alt.get("x-default") === alt.get("en"),
      p + " alternate set",
    );
    for (const [code, url] of alt) {
      const u = new URL(url);
      const other = pages.get(u.pathname);
      check(
        u.origin === origin &&
          other &&
          u.pathname === translatedPath(code) &&
          other("html").attr("lang") === (code === "x-default" ? "en" : code) &&
          other('link[hreflang="' + lang + '"]').attr("href") === self,
        p + " alternate " + code,
      );
    }
    for (const e of $("a[href]").toArray()) {
      const u = new URL($(e).attr("href"), self);
      if (u.origin !== origin) continue;
      if (u.pathname.startsWith("/media/") && u.pathname.endsWith(".webp")) {
        assets.add(u.pathname);
        continue;
      }
      const dest = pages.get(u.pathname);
      if (
        !dest ||
        (u.hash &&
          !dest('[id="' + decodeURIComponent(u.hash.slice(1)) + '"]').length)
      )
        report.brokenLinks.push([p, u.href]);
    }
  }
  const distances = new Map([["/", 0]]),
    queue = ["/"];
  while (queue.length) {
    const p = queue.shift();
    for (const to of edges.get(p) || []) {
      if (!distances.has(to)) {
        distances.set(to, distances.get(p) + 1);
        queue.push(to);
      }
    }
  }
  for (const p of paths) {
    if (!distances.has(p)) report.orphanPages.push(p);
    else check(distances.get(p) <= 3, p + " click depth " + distances.get(p));
  }
  report.maximumClickDepth = Math.max(...distances.values());
  await batch(assets, async (a) =>
    check((await get(a, { method: "HEAD" })).status === 200, "asset " + a),
  );
  check((await get("/missing-seo-test/")).status === 404, "404 status");
  if (live) {
    for (const from of ["/en/", "/en/guides/", "/guides"]) {
      let url = origin + from;
      let res = await fetch(url, { redirect: "manual" });
      const hops = [];
      while (
        [301, 302, 303, 307, 308].includes(res.status) &&
        hops.length < 6
      ) {
        const next = new URL(res.headers.get("location"), url).href;
        hops.push({ url, status: res.status, next });
        url = next;
        res = await fetch(url, { redirect: "manual" });
      }
      report.redirectChecks.push({
        from,
        hops,
        final: url,
        status: res.status,
      });
      check(res.status === 200 && hops.length === 1, "redirect " + from);
    }
  }
  if (live || process.argv.includes("--external"))
    await batch(
      external,
      async (url) => {
        try {
          const r = await fetch(url, {
            method: "GET",
            signal: AbortSignal.timeout(9000),
          });
          await r.body?.cancel();
          report.externalChecks.push({ url, status: r.status, final: r.url });
          if (r.status === 404 || r.status === 410)
            report.brokenLinks.push(["external", url]);
          else if (!r.ok)
            report.warnings.push(url + " external HTTP " + r.status);
        } catch {
          report.warnings.push(url + " external check inconclusive");
        }
      },
      4,
    );
  browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || "chrome",
  });
  const page = await browser.newPage({ javaScriptEnabled: false });
  for (const width of live ? [390] : [375, 820, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    for (const p of paths) {
      // Measure the rendered layout after external stylesheets have loaded.
      await page.goto(site.base + p, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      check(
        (await page.locator("main").innerText()) &&
          (await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          )),
        p + " mobile/JS-disabled " + width,
      );
    }
  }
} catch (e) {
  report.errors.push(e.message);
} finally {
  await browser?.close();
  await site.close();
}
report.errors.push(
  ...[
    ["broken links", report.brokenLinks],
    ["orphans", report.orphanPages],
    ["duplicate metadata", report.duplicateMetadata],
    ["structured data", report.structuredDataErrors],
  ]
    .filter(([, v]) => v.length)
    .map(([k, v]) => k + ": " + v.length),
);
await mkdir("reports", { recursive: true });
const stem = "reports/" + (live ? "seo-production" : "seo-audit");
await writeFile(stem + ".json", JSON.stringify(report, null, 2) + "\n");
const counts = {
  scope: report.environment,
  checkedAt: report.checkedAt,
  totalPages: report.totalPages,
  indexablePages: report.indexablePages,
  pagesPerLanguage: JSON.stringify(report.pagesPerLanguage),
  guides: report.totalGuides,
  maxClickDepth: report.maximumClickDepth,
  brokenLinks: report.brokenLinks.length,
  orphans: report.orphanPages.length,
  duplicateMetadata: report.duplicateMetadata.length,
  structuredDataErrors: report.structuredDataErrors.length,
  warnings: report.warnings.length,
  errors: report.errors.length,
};
await writeFile(
  stem + ".md",
  "# SEO Audit\n\n| Metric | Result |\n|---|---|\n" +
    Object.entries(counts)
      .map(([k, v]) => "| " + k + " | " + v + " |")
      .join("\n") +
    "\n\n## Errors\n\n" +
    (report.errors.join("\n\n") || "None") +
    "\n\n## Warnings\n\n" +
    (report.warnings.join("\n\n") || "None") +
    "\n",
);
console.log(counts);
if (report.errors.length) {
  console.error(report.errors.slice(0, 12));
  process.exitCode = 1;
}
