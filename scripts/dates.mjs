// Editorial dates for non-article routes; update when their visible content changes.
import { readFileSync } from "node:fs";
export const dates = {
  home: "2026-12-16",
  "learn-english": "2026-12-16",
  "ai-translator": "2026-12-16",
  "translate-selected-text": "2026-12-16",
  "vocabulary-builder": "2026-12-16",
  "byok-translator": "2026-12-16",
  contact: "2026-12-12",
  privacy: "2026-12-12",
  changelog: "2026-12-13",
  about: "2026-12-12",
  guides: "2026-12-12",
};
export function modified(url) {
  const parts = new URL(url).pathname.split("/").filter(Boolean);
  const prefix = ["zh-cn", "zh-tw", "ja", "ko", "es", "fr", "it"].includes(
    parts[0],
  )
    ? parts.shift()
    : "en";
  if (parts[1] === "developer-english") return dates.guides;
  if (parts[0] === "guides" && parts[1]) {
    const locale =
      prefix === "zh-cn" ? "zh-CN" : prefix === "zh-tw" ? "zh-TW" : prefix;
    const markdown = readFileSync(
      new URL(
        "../src/content/guides/" + locale + "/" + parts[1] + ".md",
        import.meta.url,
      ),
      "utf8",
    );
    const date = markdown.match(/^updated:\s*["']?(\d{4}-\d\d-\d\d)/m)?.[1];
    if (!date) throw Error("Missing update date for " + url);
    return date;
  }
  return dates[parts[0] || "home"];
}
