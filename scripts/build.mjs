// Direct Upload has no remote build step. Recover the already-public ownership
// marker when a local builder has no injected value; never log that value.
import { load } from "cheerio";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";

const home = "https://lingotap.kakacn.com/";
const selector = 'meta[name="google-site-verification"]';
const fingerprint =
  "582fabd3b264595ade7ac41dcb54577271016e900074ae1195988c23572d9afb";
const env = { ...process.env };
if (!env.PUBLIC_GOOGLE_SITE_VERIFICATION) {
  const response = await fetch(home, {
    redirect: "error",
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok)
    throw Error("Cannot recover the public production verification tag");
  env.PUBLIC_GOOGLE_SITE_VERIFICATION = load(await response.text())(
    selector,
  ).attr("content");
}
const token = env.PUBLIC_GOOGLE_SITE_VERIFICATION;
if (
  !token ||
  createHash("sha256").update(token).digest("hex") !== fingerprint
) {
  throw Error(
    "Production ownership marker missing or changed. Check the verified Search Console property before building.",
  );
}
execFileSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build"], {
  env,
  stdio: "inherit",
});
const actual = load(await readFile("dist/index.html", "utf8"))(selector);
if (actual.length !== 1 || actual.attr("content") !== token)
  throw Error("Built homepage failed ownership verification check");
await import("./headers.mjs");
