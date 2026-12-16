import { signal } from "@zaakiyjs/signals";
import type { Locale } from "../types/content";
import { DEFAULT_LOCALE, isLocale, getDirection } from "../i18n/config";
import { getDictionarySync } from "../i18n/dictionaries";
import { pillars } from "../content/pillars";
import { approachStages } from "../content/approach";
import { caseStudies } from "../content/work";
import { insights } from "../content/insights";
import { siteConfig } from "../content/site";
import { applyClientHead, constructMetadata, type PageMetadata } from "./seo";
import {
  getBreadcrumbStructuredData,
  getFaqStructuredData,
  getOrganizationStructuredData,
  getPersonStructuredData,
  getPortfolioItemListStructuredData,
  getProfilePageStructuredData,
  getTechArticleStructuredData,
  getWebSiteStructuredData,
} from "./structured-data";

export type RouteKind =
  | { kind: "home"; locale: Locale }
  | { kind: "about"; locale: Locale }
  | { kind: "pillar"; locale: Locale; slug: string }
  | { kind: "approach"; locale: Locale; slug: string }
  | { kind: "work"; locale: Locale; slug: string }
  | { kind: "insight"; locale: Locale; slug: string }
  | { kind: "not-found"; locale: Locale };

export function parseRoute(pathname: string): RouteKind {
  const clean = pathname.split("?")[0]?.split("#")[0] || "/";
  const segments = clean.split("/").filter(Boolean);

  if (segments.length === 0) {
    return { kind: "home", locale: DEFAULT_LOCALE };
  }

  const rawLocale = segments[0] ?? "";
  if (!isLocale(rawLocale)) {
    return { kind: "not-found", locale: DEFAULT_LOCALE };
  }

  const locale: Locale = rawLocale;

  if (segments.length === 1) {
    return { kind: "home", locale };
  }

  if (segments.length === 2 && segments[1] === "about") {
    return { kind: "about", locale };
  }

  if (segments.length === 3) {
    const [, section, slug] = segments;
    if (section === "pillars" && pillars.some((p) => p.slug === slug)) {
      return { kind: "pillar", locale, slug };
    }
    if (section === "approach" && approachStages.some((s) => s.slug === slug)) {
      return { kind: "approach", locale, slug };
    }
    if (section === "work" && caseStudies.some((w) => w.slug === slug)) {
      return { kind: "work", locale, slug };
    }
    if (section === "insights" && insights.some((i) => i.slug === slug)) {
      return { kind: "insight", locale, slug };
    }
  }

  return { kind: "not-found", locale };
}

export function resolveRouteSeo(route: RouteKind): {
  meta: PageMetadata;
  jsonLd: Record<string, unknown>[];
} {
  const { locale } = route;
  const dict = getDictionarySync(locale);

  if (route.kind === "home") {
    return {
      meta: constructMetadata({
        locale,
        title: `${siteConfig.name} — ${siteConfig.role[locale]}`,
        description: siteConfig.heroMission[locale],
        path: `/${locale}`,
      }),
      jsonLd: [
        getPersonStructuredData(locale),
        getOrganizationStructuredData(),
        getWebSiteStructuredData(locale),
        getPortfolioItemListStructuredData(locale),
        getFaqStructuredData(locale),
      ],
    };
  }

  if (route.kind === "about") {
    return {
      meta: constructMetadata({
        locale,
        title: `${siteConfig.name} — Executive Profile & Governance Architecture`,
        description: siteConfig.heroMission[locale],
        path: `/${locale}/about`,
        type: "profile",
      }),
      jsonLd: [
        getPersonStructuredData(locale),
        getProfilePageStructuredData(locale),
        getBreadcrumbStructuredData({
          locale,
          items: [
            { name: dict.nav.about, path: "" },
            { name: siteConfig.name, path: "/about" },
          ],
        }),
      ],
    };
  }

  if (route.kind === "pillar") {
    const pillar = pillars.find((p) => p.slug === route.slug)!;
    const desc = pillar.description ? pillar.description[locale] : pillar.summary[locale];
    return {
      meta: constructMetadata({
        locale,
        title: `${pillar.title[locale]} — Strategic Architecture`,
        description: desc,
        path: `/${locale}/pillars/${pillar.slug}`,
        type: "article",
      }),
      jsonLd: [
        getTechArticleStructuredData({
          locale,
          title: pillar.title[locale],
          description: desc,
          path: `/pillars/${pillar.slug}`,
        }),
        getBreadcrumbStructuredData({
          locale,
          items: [
            { name: dict.nav.pillars, path: "" },
            { name: pillar.title[locale], path: `/pillars/${pillar.slug}` },
          ],
        }),
      ],
    };
  }

  if (route.kind === "approach") {
    const stage = approachStages.find((s) => s.slug === route.slug)!;
    return {
      meta: constructMetadata({
        locale,
        title: `${stage.title[locale]} (${stage.subtitle[locale]}) — Operating Methodology`,
        description: stage.description[locale],
        path: `/${locale}/approach/${stage.slug}`,
        type: "article",
      }),
      jsonLd: [
        getTechArticleStructuredData({
          locale,
          title: `${stage.title[locale]} — ${stage.subtitle[locale]}`,
          description: stage.description[locale],
          path: `/approach/${stage.slug}`,
        }),
        getBreadcrumbStructuredData({
          locale,
          items: [
            { name: dict.nav.approach, path: "" },
            { name: stage.title[locale], path: `/approach/${stage.slug}` },
          ],
        }),
      ],
    };
  }

  if (route.kind === "work") {
    const study = caseStudies.find((s) => s.slug === route.slug)!;
    return {
      meta: constructMetadata({
        locale,
        title: study.title[locale],
        description: study.summary[locale],
        path: `/${locale}/work/${study.slug}`,
        type: "article",
      }),
      jsonLd: [
        getTechArticleStructuredData({
          locale,
          title: study.title[locale],
          description: study.summary[locale],
          path: `/work/${study.slug}`,
        }),
        getBreadcrumbStructuredData({
          locale,
          items: [
            { name: dict.nav.work, path: "" },
            { name: study.title[locale], path: `/work/${study.slug}` },
          ],
        }),
      ],
    };
  }

  if (route.kind === "insight") {
    const article = insights.find((a) => a.slug === route.slug)!;
    return {
      meta: constructMetadata({
        locale,
        title: article.title[locale],
        description: article.excerpt[locale],
        path: `/${locale}/insights/${article.slug}`,
        type: "article",
        publishedTime: article.date,
      }),
      jsonLd: [
        getTechArticleStructuredData({
          locale,
          title: article.title[locale],
          description: article.excerpt[locale],
          path: `/insights/${article.slug}`,
          datePublished: article.date,
        }),
        getBreadcrumbStructuredData({
          locale,
          items: [
            { name: dict.nav.insights, path: "" },
            { name: article.title[locale], path: `/insights/${article.slug}` },
          ],
        }),
      ],
    };
  }

  return {
    meta: constructMetadata({
      locale,
      title: `404 — ${siteConfig.name}`,
      description: siteConfig.heroMission[locale],
      path: `/${locale}`,
    }),
    jsonLd: [getWebSiteStructuredData(locale)],
  };
}

function getInitialPath(): string {
  if (typeof window === "undefined") return "/en";
  return window.location.pathname || "/en";
}

export const currentPathSignal = signal<string>(getInitialPath());

export function syncHeadForPath(pathname: string): void {
  const route = parseRoute(pathname);
  const { meta, jsonLd } = resolveRouteSeo(route);
  applyClientHead(meta, getDirection(route.locale), jsonLd);
}

export function navigateTo(href: string, options?: { replace?: boolean }): void {
  if (typeof window === "undefined") return;

  const [pathPart = "/en", hashPart] = href.split("#");
  const targetPath = pathPart || window.location.pathname;
  const fullUrl = hashPart ? `${targetPath}#${hashPart}` : targetPath;

  if (options?.replace) {
    window.history.replaceState(null, "", fullUrl);
  } else {
    window.history.pushState(null, "", fullUrl);
  }

  currentPathSignal.value = targetPath;
  syncHeadForPath(targetPath);

  if (hashPart) {
    requestAnimationFrame(() => {
      const targetEl = document.getElementById(hashPart);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

export function handleClientLinkClick(event: MouseEvent, href: string): void {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  if (!href.startsWith("/")) return;
  event.preventDefault();
  navigateTo(href);
}

/**
 * Validated href binder compatible with ZaakiyJS's strict compile-time URL safety ([ZC1005]).
 * Only permits relative paths (/), https://, and mailto: URLs.
 */
export function bindSafeHref(url: string): (el: HTMLAnchorElement | null) => void {
  return (el) => {
    if (!el) return;
    if (url.startsWith("/") || url.startsWith("https://") || url.startsWith("mailto:")) {
      el.setAttribute("href", url);
    }
  };
}
