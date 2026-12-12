import { origin } from "../lib/site";
export const GET = () =>
  new Response(
    "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap-index.xml\n",
    { headers: { "Content-Type": "text/plain" } },
  );
