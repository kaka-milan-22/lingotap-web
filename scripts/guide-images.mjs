// Run after a build when guide titles change. Commit the JPEGs for browser-free Pages builds.
import { existsSync } from "node:fs";
import { chromium } from "@playwright/test";
import { load } from "cheerio";
import { readFile, readdir, mkdir } from "node:fs/promises";
import { join } from "node:path";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  const image = async (path, mime) =>
    "data:" + mime + ";base64," + (await readFile(path)).toString("base64");
  const logo = await image("public/logo.png", "image/png"),
    alps = await image("public/media/alps-818.webp", "image/webp");
  const font = await image(
    "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
    "font/woff2",
  );
  const files = (await readdir("dist", { recursive: true })).filter((p) =>
    p.endsWith("index.html"),
  );
  let count = 0;
  for (const file of files) {
    const $ = load(await readFile(join("dist", file), "utf8")),
      slug = $("body").attr("data-article");
    const path = new URL($('meta[property="og:image"]').attr("content"))
      .pathname;
    if (!path.startsWith("/media/pages/") && !path.startsWith("/media/guides/"))
      continue;
    if (process.argv.includes("--missing-only") && existsSync("public" + path))
      continue;
    if (slug && process.argv.includes("--pages-only")) continue;
    const lang = $("html").attr("lang"),
      title = slug
        ? $("h1").text().trim()
        : $("title").text().split(" | LingoTap")[0];
    await page.setContent(
      `<html lang="${lang}"><style>@font-face{font-family:I;src:url(${font});font-weight:100 900}*{box-sizing:border-box}body{margin:0;background:#153c29;color:#fafbfc;font:25px I,system-ui,sans-serif}header{margin:36px 54px 0;padding-bottom:22px;border-bottom:1px solid #72917c;display:flex;align-items:center;gap:14px;font-size:32px;font-weight:650}header img{width:54px}small{margin-left:auto;font-size:21px;font-weight:450;color:#dcfce7}h1{margin:0 54px;height:326px;display:flex;align-items:center;font-size:64px;line-height:1.12;letter-spacing:-.04em;text-wrap:balance}html:lang(th) h1{letter-spacing:normal;line-height:1.3;font-size:58px}.land{display:block;width:100%;height:195px;object-fit:cover}</style><header><img src="${logo}">LingoTap<small>lingotap.kakacn.com</small></header><h1><span></span></h1><img class="land" src="${alps}"></html>`,
    );
    await page
      .locator("h1 span")
      .evaluate((el, t) => (el.textContent = t), title);
    await page.evaluate(() => document.fonts.ready);
    if (await page.locator("h1 span").evaluate((el) => el.clientHeight > 326))
      throw Error("Title overflow: " + title);
    const dir = "public" + path.slice(0, path.lastIndexOf("/"));
    await mkdir(dir, { recursive: true });
    await page.screenshot({ path: "public" + path, quality: 84 });
    count++;
  }
  console.log("Generated " + count + " localized 1200 × 630 cards.");
} finally {
  await browser.close();
}
