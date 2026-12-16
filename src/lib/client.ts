import { guideSlugs } from "./providers";
import { attribution } from "./attribution";
const root = document.documentElement;
const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};
const ga = document.body.dataset.ga;
const pagePath = document.body.dataset.pagePath;
type AnalyticsWindow = Window & {
  dataLayer: unknown[];
  gtag?: (...args: unknown[]) => void;
};
const analytics = window as unknown as AnalyticsWindow;
// Keep native email navigation private, including GA enhanced outbound measurement.
for (const type of ["click", "auxclick"])
  window.addEventListener(
    type,
    (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest('a[href^="mailto:"]')
      )
        event.stopImmediatePropagation();
    },
    { capture: true },
  );
function enable() {
  if (!ga || analytics.gtag) return;
  analytics.dataLayer = analytics.dataLayer || [];
  analytics.gtag = function () {
    analytics.dataLayer.push(arguments);
  };
  analytics.gtag("js", new Date());
  analytics.gtag("config", ga, {
    page_location: location.origin + pagePath,
    ...attribution(location.href, document.referrer),
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + ga;
  document.head.append(script);
  const article = document.body.dataset.article;
  if (article) track("guide_view");
  for (const provider of ["openai", "claude"] as const) {
    if (guideSlugs[provider] === "guides/" + article)
      track(provider + "_api_guide_view", "article", provider);
  }
}
const consent = document.querySelector<HTMLElement>(".consent");
if (consent) {
  const choice = read("analytics");
  consent.hidden = !!choice;
  if (choice === "yes") enable();
  document
    .querySelector("#analytics-settings")
    ?.addEventListener("click", () => {
      consent.hidden = false;
    });
  for (const id of ["allow", "decline"])
    document.querySelector("#" + id)?.addEventListener("click", () => {
      write("analytics", id === "allow" ? "yes" : "no");
      consent.hidden = true;
      if (id === "allow") enable();
      else if (analytics.gtag) location.reload();
    });
}
export function track(event: string, position?: string, provider?: string) {
  if (read("analytics") === "yes")
    analytics.gtag?.("event", event, {
      page_path: pagePath,
      ...(document.body.dataset.landing
        ? { landing_slug: document.body.dataset.landing }
        : {}),
      language: document.documentElement.lang,
      ...(provider ? { provider } : {}),
      ...(document.body.dataset.article && !provider
        ? { article_slug: document.body.dataset.article }
        : {}),
      ...(position ? { cta_location: position } : {}),
    });
}
const theme = document.querySelector<HTMLButtonElement>(".theme");
theme?.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
theme?.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  root.dataset.theme = dark ? "dark" : "light";
  write("theme", root.dataset.theme);
  theme.setAttribute("aria-pressed", String(dark));
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? "#16181c" : "#fafbfc");
  track("theme_change");
});
const copyAttempts = new WeakMap<HTMLElement, symbol>();
const copyTimers = new WeakMap<HTMLElement, number>();
let announceTimer: number;
function announce(message: string) {
  const region = document.querySelector("#notice");
  if (!region) return;
  region.textContent = message;
  window.clearTimeout(announceTimer);
  announceTimer = window.setTimeout(() => {
    region.textContent = "";
  }, 2000);
}

async function copyLink(button: HTMLElement) {
  const url = button.dataset.copy!;
  const attempt = Symbol();
  copyAttempts.set(button, attempt);
  window.clearTimeout(copyTimers.get(button));
  try {
    await navigator.clipboard.writeText(url);
    if (copyAttempts.get(button) !== attempt) return;
    button.dataset.copied = "true";
    announce(document.body.dataset.copied!);
    copyTimers.set(
      button,
      window.setTimeout(() => {
        delete button.dataset.copied;
      }, 2000),
    );
  } catch {
    if (copyAttempts.get(button) !== attempt) return;
    delete button.dataset.copied;
    // The native prompt makes the canonical URL selectable even inside WebViews.
    window.prompt(document.body.dataset.copyManual, url);
  }
}
document.addEventListener("click", async (e) => {
  const el = e.target instanceof Element ? e.target : null;
  const event = el?.closest<HTMLElement>("[data-event]");
  if (event?.dataset.event) {
    track(event.dataset.event, event.dataset.position, event.dataset.provider);
    if (
      event.dataset.event === "chrome_store_click" &&
      ["guides", "article_bottom"].includes(event.dataset.position || "")
    )
      track("guide_cta_click", event.dataset.position);
    if (event.dataset.event === "github_repository_click")
      track("github_click");
  }
  const copy = el?.closest<HTMLElement>("[data-copy]");
  if (copy) await copyLink(copy);
  for (const menu of document.querySelectorAll<HTMLDetailsElement>(
    "details.dropdown[open]",
  ))
    if (!menu.contains(el)) menu.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const open = [
      ...document.querySelectorAll<HTMLDetailsElement>(".dropdown[open]"),
    ].pop();
    if (open) {
      open.open = false;
      open.querySelector("summary")?.focus();
    }
  }
});
const mobile =
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
if (mobile) root.dataset.mobile = "true";
const small = matchMedia("(max-width:679px)");
function footerLayout() {
  document
    .querySelectorAll<HTMLDetailsElement>(".footgroup")
    .forEach((group) => {
      group.open = !small.matches;
    });
}
footerLayout();
small.addEventListener("change", footerLayout);

for (const item of document.querySelectorAll<HTMLDetailsElement>(
  "[data-api-faq]",
)) {
  item.addEventListener("toggle", () => {
    if (item.open) track("api_faq_expand", "faq", item.dataset.provider);
  });
}
