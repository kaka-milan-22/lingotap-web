// Public HTTP checks only. Search Console indexing and search metrics are separate.
import { parseArgs } from "node:util";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { load } from "cheerio";
import robotsParser from "robots-parser";
import { SaxesParser } from "saxes";
import { imageSize } from "image-size";

const origin = "https://lingotap.kakacn.com";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "es", "fr", "it"];
const result = {
  checkedAt: new Date().toISOString(),
  baseUrl: origin,
  status: "healthy",
  sitemaps: [],
  pages: 0,
  images: 0,
  verification: false,
  gaConfigured: false,
  errors: [],
  executionErrors: [],
};
const check = (condition, message) => {
  if (!condition) result.errors.push(message);
};
let json = process.argv.includes("--json"),
  verbose = false,
  concurrency = 5;
const pages = new Map(),
  links = [],
  images = new Set(),
  screenshots = new Set(),
  seen = new Set();
async function pool(items, action) {
  const pending = Array.from(items).values();
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      for (const item of pending) await action(item);
    }),
  );
}
async function get(path) {
  const url = new URL(path, result.baseUrl);
  if (url.origin !== new URL(result.baseUrl).origin)
    throw Error("Unexpected fetch origin");
  for (let i = 0; i < 3; i++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(12000),
        redirect: "manual",
      });
      if ((response.status === 429 || response.status >= 500) && i < 2) {
        await response.body?.cancel();
        const retryAfter = Number(response.headers.get("retry-after"));
        await delay(
          Math.min(10000, Math.max(400 * 2 ** i, retryAfter * 1000 || 0)),
        );
        continue;
      }
      const body = Buffer.from(await response.arrayBuffer());
      if (verbose) console.error(response.status, path);
      check(response.status === 200, path + " HTTP " + response.status);
      check(
        !/\b(noindex|none)\b/i.test(response.headers.get("x-robots-tag") || ""),
        path + " X-Robots-Tag",
      );
      return { response, body };
    } catch (e) {
      if (i === 2) throw Error(path + " request failed: " + e.message);
      await delay(400 * 2 ** i);
    }
  }
}
function validSite(url) {
  try {
    return (
      new URL(url).origin === origin &&
      !new URL(url).search &&
      !new URL(url).hash &&
      new URL(url).href === url
    );
  } catch {
    return false;
  }
}
async function sitemap(url) {
  if (!validSite(url) || seen.has(url)) {
    check(false, "Invalid or repeated sitemap: " + url);
    return;
  }
  seen.add(url);
  const path = new URL(url).pathname,
    { body, response } = await get(path);
  check(
    /xml/i.test(response.headers.get("content-type") || ""),
    path + " MIME",
  );
  const xml = body.toString();
  try {
    new SaxesParser().write(xml).close();
  } catch {
    check(false, path + " invalid XML");
    return;
  }
  const $ = load(xml, { xmlMode: true }),
    root = $.root().children().first(),
    kind = root[0]?.name;
  check(
    root.attr("xmlns") === "http://www.sitemaps.org/schemas/sitemap/0.9",
    path + " sitemap namespace",
  );
  if (!["sitemapindex", "urlset"].includes(kind)) {
    check(false, path + " invalid root");
    return;
  }
  const nodes = root.children(kind === "urlset" ? "url" : "sitemap");
  check(nodes.length > 0, path + " empty");
  result.sitemaps.push({ path, kind, entries: nodes.length });
  for (const n of nodes.toArray()) {
    const loc = $(n).children("loc").text().trim();
    if (!validSite(loc)) {
      check(false, path + " invalid loc");
      continue;
    }
    if (kind === "sitemapindex") await sitemap(loc);
    else {
      check(!pages.has(loc), "Duplicate sitemap URL " + loc);
      pages.set(loc, null);
    }
  }
}
async function inspect(url) {
  const path = new URL(url).pathname,
    { response, body } = await get(path),
    $ = load(body);
  const meta = (k) =>
    $("meta")
      .filter((_, e) => $(e).attr("name") === k || $(e).attr("property") === k)
      .attr("content")
      ?.trim();
  const title = $("title").text().trim(),
    description = meta("description"),
    lang = $("html").attr("lang");
  check(
    /html/i.test(response.headers.get("content-type") || ""),
    path + " HTML MIME",
  );
  check(
    $('link[rel="canonical"]').length === 1 &&
      $('link[rel="canonical"]').attr("href") === url,
    path + " canonical",
  );
  check(
    title && description && $("main h1").length === 1,
    path + " title/description/H1",
  );
  check(meta("robots"), path + " missing robots meta");
  for (const k of ["robots", "googlebot"])
    check(!/\b(noindex|none)\b/i.test(meta(k) || ""), path + " " + k);
  for (const [key, want] of Object.entries({
    "og:url": url,
    "og:title": title,
    "og:description": description,
    "twitter:title": title,
    "twitter:description": description,
    "twitter:creator": "@kakadevops",
    "twitter:card": "summary_large_image",
  }))
    check(meta(key) === want, path + " " + key);
  const img = meta("og:image");
  check(validSite(img) && img === meta("twitter:image"), path + " share image");
  if (validSite(img)) images.add(img);
  check(
    meta("og:locale") &&
      meta("og:type") &&
      meta("og:image:width") === "1200" &&
      meta("og:image:height") === "630",
    path + " OG fields",
  );
  const alts = new Map();
  for (const el of $("link[hreflang]").toArray()) {
    const code = $(el).attr("hreflang"),
      target = $(el).attr("href");
    check(
      !alts.has(code) && validSite(target),
      path + " invalid alternate " + code,
    );
    alts.set(code, target);
  }
  const expectedLang =
    languages.find(
      (c) => c !== "en" && path.startsWith("/" + c.toLowerCase() + "/"),
    ) || "en";
  check(lang === expectedLang, path + " language");
  check(
    alts.get(lang) === url &&
      !!alts.get("en") &&
      alts.get("en") === alts.get("x-default"),
    path + " hreflang",
  );
  const ids = new Set(
    $("[id]")
      .map((_, e) => $(e).attr("id"))
      .get(),
  );
  for (const el of $("a[href]").toArray()) {
    try {
      const dest = new URL($(el).attr("href"), url);
      if (dest.origin === origin) {
        check(
          ![...dest.searchParams.keys()].some((k) => k.startsWith("utm_")),
          path + " internal UTM",
        );
        if (
          dest.pathname.startsWith("/media/") &&
          dest.pathname.endsWith(".webp")
        ) {
          screenshots.add(dest.pathname);
          continue;
        }
        links.push({
          from: path,
          to: dest.origin + dest.pathname,
          id: decodeURIComponent(dest.hash.slice(1)),
        });
      }
    } catch {
      check(false, path + " invalid link");
    }
  }
  if (path === "/") {
    result.verification = !!meta("google-site-verification");
    check(result.verification, "Missing ownership marker");
    result.gaConfigured = !!$("body").attr("data-ga");
  }
  pages.set(url, { title, description, lang, alts, ids });
}
async function run() {
  const { values } = parseArgs({
    options: {
      json: { type: "boolean" },
      verbose: { type: "boolean" },
      "base-url": { type: "string" },
      concurrency: { type: "string" },
    },
  });
  json = !!values.json;
  verbose = !!values.verbose;
  concurrency = Number(values.concurrency ?? 5);
  if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 50)
    throw Error("Concurrency must be 1–50");
  const base = new URL(values["base-url"] || origin);
  if (
    !["http:", "https:"].includes(base.protocol) ||
    base.username ||
    base.password ||
    base.pathname !== "/" ||
    base.search ||
    base.hash
  )
    throw Error("Expected an HTTP(S) base origin");
  result.baseUrl = base.origin;
  const { body, response } = await get("/robots.txt"),
    robots = body.toString();
  check(
    /text\/plain/i.test(response.headers.get("content-type") || ""),
    "robots.txt MIME",
  );
  const policy = robotsParser(origin + "/robots.txt", robots);
  const refs = policy.getSitemaps();
  check(
    refs.includes(origin + "/sitemap-index.xml"),
    "Missing official sitemap in robots.txt",
  );
  for (const u of refs) await sitemap(u);
  check(pages.has(origin + "/"), "Missing homepage");
  for (const url of [...pages.keys(), ...seen])
    check(
      policy.isAllowed(url, "Googlebot") !== false,
      url + " blocked by robots.txt",
    );
  result.pages = pages.size;
  await pool(pages.keys(), inspect);
  const titles = new Set(),
    descriptions = new Set();
  for (const [url, p] of pages) {
    check(!titles.has(p.title), "Duplicate title at " + url);
    titles.add(p.title);
    check(!descriptions.has(p.description), "Duplicate description at " + url);
    descriptions.add(p.description);
    const path = new URL(url).pathname;
    const suffix =
      !p.lang || p.lang === "en" ? path : path.slice(p.lang.length + 1);
    for (const code of [...languages, "x-default"]) {
      const dest =
        origin +
        (code === "en" || code === "x-default"
          ? ""
          : "/" + code.toLowerCase()) +
        suffix;
      if (pages.has(dest))
        check(
          p.alts.get(code) === dest && pages.get(dest).alts.get(p.lang) === url,
          url + " hreflang reciprocity " + code,
        );
      else
        check(
          !p.alts.has(code),
          url + " missing alternate destination " + code,
        );
    }
    check(
      [...p.alts.keys()].every(
        (k) => languages.includes(k) || k === "x-default",
      ),
      url + " unknown hreflang",
    );
  }
  for (const { from, to, id } of links) {
    const target = pages.get(to);
    check(
      target && (!id || target.ids.has(id)),
      from + " broken internal link " + to + (id ? "#" + id : ""),
    );
  }
  await pool(screenshots, async (path) => {
    const { response, body } = await get(path);
    check(
      response.headers.get("content-type")?.startsWith("image/webp") &&
        imageSize(body).width > 0,
      path + " screenshot",
    );
  });
  await pool(images, async (url) => {
    const path = new URL(url).pathname,
      { response, body } = await get(path);
    try {
      const size = imageSize(body);
      check(
        size.width === 1200 &&
          size.height === 630 &&
          response.headers.get("content-type")?.startsWith("image/"),
        path + " image dimensions/MIME",
      );
    } catch {
      check(false, path + " invalid image");
    }
  });
  result.images = images.size;
}
try {
  await run();
} catch (e) {
  result.executionErrors.push(e.message);
}
let code = result.executionErrors.length ? 2 : result.errors.length ? 1 : 0;
result.status = ["healthy", "validation_failed", "execution_error"][code];
const lines = [
  "# LingoTap public SEO health",
  "",
  result.checkedAt + " · " + result.status,
  "",
  `Pages: ${result.pages} · Unique share images: ${result.images} · Ownership marker present: ${result.verification} · GA configured: ${result.gaConfigured}`,
  "",
  ...result.sitemaps.map(
    (s) => `- ${s.path} (${s.kind}, ${s.entries} entries)`,
  ),
  "",
  ...result.errors,
  ...result.executionErrors,
];
try {
  await mkdir("reports", { recursive: true });
  await writeFile(
    "reports/seo-health.json",
    JSON.stringify(result, null, 2) + "\n",
  );
  await writeFile("reports/seo-health.md", lines.join("\n").trimEnd() + "\n");
} catch (e) {
  result.executionErrors.push("Cannot write SEO health reports: " + e.message);
  result.status = "execution_error";
  lines.push(result.executionErrors.at(-1));
  code = 2;
}
console.log(json ? JSON.stringify(result) : lines.join("\n"));
process.exitCode = code;
