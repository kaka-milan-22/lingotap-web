// Only campaign tuples owned by this site may reach analytics.
export const campaigns = [
  ["github", "referral", "lingotap_readme"],
  ["github", "referral", "github_profile"],
  ["ittools", "referral", "related_projects"],
  ["x", "social", "product_launch"],
  ["reddit", "social", "product_launch"],
  ["linux_do", "referral", "community"],
  ["v2ex", "referral", "community"],
  ["product_hunt", "referral", "product_launch"],
] as const;

export function attribution(locationUrl: string, referrer: string) {
  const params = new URL(locationUrl).searchParams;
  const campaign = campaigns.find(
    ([source, medium, name]) =>
      source === params.get("utm_source") &&
      medium === params.get("utm_medium") &&
      name === params.get("utm_campaign"),
  );
  // Send only the origin of known traffic sources. Referrer paths, queries,
  // credentials and unrecognized hostnames can contain personal information.
  let page_referrer = "";
  if (referrer) {
    const from = new URL(referrer);
    if (
      from.protocol === "https:" &&
      /^(?:(?:www\.)?(?:google\.(?:com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})|bing\.com|duckduckgo\.com|github\.com|reddit\.com|x\.com|v2ex\.com|producthunt\.com)|linux\.do|tools\.kakacn\.com|t\.co)$/.test(
        from.hostname,
      )
    )
      page_referrer = from.origin + "/";
  }
  return {
    page_referrer,
    ...(campaign
      ? {
          campaign_source: campaign[0],
          campaign_medium: campaign[1],
          campaign_name: campaign[2],
        }
      : {}),
  };
}
