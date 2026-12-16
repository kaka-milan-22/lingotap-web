// Local production fixture with the generated CSP and Cloudflare-style 404 handling.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import handler from "serve-handler";
import { pathToFileURL } from "node:url";
export async function serve(port = 0) {
  const headers = await readFile("dist/_headers", "utf8");
  const redirects = (await readFile("dist/_redirects", "utf8"))
    .split("\n")
    .filter((line) => line.startsWith("/"))
    .map((line) => line.trim().split(/\s+/));
  const policy = headers.match(/^  Content-Security-Policy: (.+)$/m)[1];
  const server = createServer(async (req, res) => {
    res.setHeader("Content-Security-Policy", policy);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    const target = new URL(req.url, "http://localhost");
    for (const [from, to, status] of redirects) {
      const wildcard = from.endsWith("*");
      const prefix = wildcard ? from.slice(0, -1) : from;
      if (
        wildcard
          ? target.pathname.startsWith(prefix)
          : target.pathname === prefix
      ) {
        const suffix = target.pathname.slice(prefix.length);
        const location = to.replace(":splat", () => suffix) + target.search;
        res.writeHead(Number(status), { Location: location });
        return res.end();
      }
    }
    if (target.pathname.endsWith("/"))
      req.url = target.pathname + "index.html" + target.search;
    await handler(req, res, {
      public: "dist",
      cleanUrls: false,
      directoryListing: false,
    });
  });
  await new Promise((resolve, reject) =>
    server.once("error", reject).listen(port, "127.0.0.1", resolve),
  );
  return {
    base: "http://127.0.0.1:" + server.address().port,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}
if (import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log((await serve(Number(process.argv[2] || 4327))).base);
