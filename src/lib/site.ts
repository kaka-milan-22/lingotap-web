export const origin = "https://lingotap.kakacn.com";
export const email = "kakazhang10@gmail.com";
export const mailto = "mailto:" + email;
export const profile = "https://github.com/kaka-milan-22";
export const repo = profile + "/LingoTap";
export const x = "https://x.com/kakadevops";
export const store =
  "https://chromewebstore.google.com/detail/lingotap/cfdncgeodbegdpcedkcgnofdkpnkmjdg";
export const install = (position: string, articleSlug?: string) =>
  store +
  "?" +
  new URLSearchParams({
    utm_source: "lingotap_website",
    utm_medium: "referral",
    utm_campaign: articleSlug || position === "guides" ? "guides" : "organic",
    utm_content: articleSlug || position,
  });
export const langs = [
  "en",
  "zh-CN",
  "th",
  "ja",
  "ko",
  "es",
  "fr",
  "it",
] as const;
export type Lang = (typeof langs)[number];
export const names: Record<Lang, string> = {
  en: "English",
  "zh-CN": "简体中文",
  th: "ไทย",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  fr: "Français",
  it: "Italiano",
};
export const path = (lang: Lang, slug = "") =>
  (lang === "en" ? "/" : "/" + lang.toLowerCase() + "/") +
  (slug ? slug + "/" : "");
export const guideLang = (lang: Lang) =>
  lang === "zh-CN" || lang === "th" ? lang : "en";
export const contentDate = "2026-12-16";

export const guideHub = "guides/developer-english";
export const isGuideArticle = (slug: string) =>
  slug.startsWith("guides/") && slug !== guideHub;
export const landingSlugs = [
  "learn-english",
  "ai-translator",
  "translate-selected-text",
  "vocabulary-builder",
  "byok-translator",
] as const;
export type LandingSlug = (typeof landingSlugs)[number];
export const isLanding = (slug: string): slug is LandingSlug =>
  landingSlugs.some((s) => s === slug);
export const shareImage = (lang: Lang, slug: string) =>
  isLanding(slug)
    ? "/media/share-" + lang + ".png"
    : isGuideArticle(slug)
      ? "/media/guides/" + lang + "/" + slug.slice(7) + ".jpg"
      : slug
        ? "/media/pages/" + lang + "/" + slug.replaceAll("/", "-") + ".jpg"
        : "/media/share-" + lang + ".png";
