// Regenerate after changing branding or homepage slogans, then commit public/media/share-*.png.
import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  const data = async (file, type) =>
    "data:" + type + ";base64," + (await readFile(file)).toString("base64");
  const logo = await data("public/logo.png", "image/png"),
    alps = await data("public/media/alps-818.webp", "image/webp");
  const inter = await data(
    "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
    "font/woff2",
  );
  const serif = await data(
    "node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2",
    "font/woff2",
  );
  for (const locale of ["en", "zh-CN", "th", "ja", "ko", "es", "fr", "it"]) {
    if (process.argv.includes("--thai-only") && locale !== "th") continue;
    const t = JSON.parse(
      await readFile("src/lib/locales/" + locale + ".json", "utf8"),
    );
    await page.setContent(
      `<!doctype html><html lang="${locale}"><style>@font-face{font-family:I;src:url(${inter});font-weight:100 900}@font-face{font-family:P;src:url(${serif});font-style:italic}*{box-sizing:border-box}body{margin:0;background:#16181c;color:#e8e8e4;font:30px I,sans-serif}header{margin:32px 54px 0;padding-bottom:20px;border-bottom:1px solid #34383e;display:flex;align-items:center;gap:14px;font-weight:720}header img{width:52px}small{margin-left:auto;font-size:21px;font-weight:450;color:#a6aea9}h1{font-size:60px;letter-spacing:-.05em;line-height:1.1;margin:28px 54px 24px}em{display:block;font-family:P,Georgia,serif;color:#bde5b5}html:lang(th) h1{letter-spacing:normal;line-height:1.3;font-size:54px}.land{width:100%;height:310px;object-fit:cover}</style><header><img src="${logo}">LingoTap<small>lingotap.kakacn.com</small></header><h1></h1><img class="land" src="${alps}"></html>`,
    );
    await page.locator("h1").evaluate(
      (el, words) => {
        el.textContent = words[0];
        const em = document.createElement("em");
        em.textContent = words[1];
        el.append(em);
      },
      [t.first, t.second],
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "public/media/share-" + locale + ".png" });
  }
} finally {
  await browser.close();
}
