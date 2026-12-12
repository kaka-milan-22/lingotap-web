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
type AnalyticsWindow = Window & {
  dataLayer: unknown[];
  gtag?: (...args: unknown[]) => void;
};
const analytics = window as unknown as AnalyticsWindow;
function enable() {
  if (!ga || analytics.gtag) return;
  analytics.dataLayer = analytics.dataLayer || [];
  analytics.gtag = function () {
    analytics.dataLayer.push(arguments);
  };
  analytics.gtag("js", new Date());
  analytics.gtag("config", ga, {
    page_location: location.origin + location.pathname,
    page_referrer: "",
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + ga;
  document.head.append(script);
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
export function track(event: string, position?: string) {
  if (read("analytics") === "yes")
    analytics.gtag?.("event", event, position ? { position } : {});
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
export function notice(message: string) {
  const p = document.querySelector("#notice");
  if (p) p.textContent = message;
}
document.addEventListener("click", async (e) => {
  const el = e.target instanceof Element ? e.target : null;
  const event = el?.closest<HTMLElement>("[data-event]");
  if (event?.dataset.event) {
    track(event.dataset.event, event.dataset.position);
    if (event.dataset.event === "github_repository_click")
      track("github_click");
  }
  const copy = el?.closest<HTMLElement>("[data-copy]");
  if (copy) {
    const url = copy.dataset.copy || location.href;
    try {
      await navigator.clipboard.writeText(url);
      notice(document.body.dataset.copied || "Copied");
    } catch {
      window.prompt("Copy link", url);
    }
  }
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
