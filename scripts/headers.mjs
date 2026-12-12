// Authorize the exact inline scripts emitted by Astro, including the pre-paint theme.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { load } from "cheerio";
const headers = await readFile("public/_headers", "utf8");
// JSON-LD data blocks do not execute. Only executable inline scripts need hashes.
const executable = new Set();
for (const file of await readdir("dist", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const $ = load(await readFile("dist/" + file, "utf8"));
  $('script:not([src]):not([type="application/ld+json"])').each((_, el) =>
    executable.add(
      "'sha256-" +
        createHash("sha256")
          .update($(el).html() || "")
          .digest("base64") +
        "'",
    ),
  );
}
await writeFile(
  "dist/_headers",
  headers.replace(
    "script-src 'self'",
    "script-src 'self' " + [...executable].join(" "),
  ),
);
