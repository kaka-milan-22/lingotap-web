import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("./seo-health.mjs", import.meta.url));
const run = promisify(execFile);
test("HTTP validation failures and process failures have distinct JSON reports", async () => {
  const root = await mkdtemp(join(tmpdir(), "lingotap-health-"));
  const server = createServer((req, res) => {
    if (req.url === "/robots.txt") {
      res.setHeader("content-type", "text/plain");
      res.end(
        "User-agent: *\nAllow: /\nSitemap: https://lingotap.kakacn.com/sitemap-index.xml\n",
      );
      return;
    }
    res.setHeader("content-type", "application/xml");
    res.end("<sitemapindex><broken></sitemapindex>");
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    for (const [args, code, status] of [
      [
        ["--base-url", "http://127.0.0.1:" + server.address().port],
        1,
        "validation_failed",
      ],
      [["--concurrency", "0"], 2, "execution_error"],
    ]) {
      await assert.rejects(
        run(process.execPath, [cli, "--json", ...args], { cwd: root }),
        (e) => {
          assert.equal(e.code, code);
          assert.equal(JSON.parse(e.stdout).status, status);
          return true;
        },
      );
      const result = JSON.parse(
        await readFile(join(root, "reports/seo-health.json"), "utf8"),
      );
      assert.equal(result.status, status);
      if (code === 1)
        assert(result.errors.includes("/sitemap-index.xml invalid XML"));
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await rm(root, { recursive: true, force: true });
  }
});
