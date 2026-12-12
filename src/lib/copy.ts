import type { Lang } from "./site";
import type en from "./locales/en.json";
const files = import.meta.glob<typeof en>("./locales/*.json", {
  eager: true,
  import: "default",
});
export const copy = (lang: Lang) => files["./locales/" + lang + ".json"];
export const faq = (lang: Lang) => {
  const t = copy(lang);
  return (
    [
      "what",
      "free",
      "setup",
      "keys",
      "providers",
      "context",
      "local",
      "backup",
      "history",
      "languages",
    ] as const
  ).map((k) => ({ question: t[`q${k}`], answer: t[k] }));
};
