import { escapeHtml, normalizeCanonical } from "@zaakiyjs/seo";
import type { Locale } from "../types/content";
import { siteConfig } from "../content/site";
import { LOCALES } from "../i18n/config";

export function getBaseUrl(): string {
  const fromNode =
    typeof process !== "undefined" && process.env
      ? process.env.SITE_URL || process.env.VITE_SITE_URL
      : undefined;
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const raw = fromNode || metaEnv?.VITE_SITE_URL || "https://desertwhales.tech";
  return raw.replace(/\/$/, "");
}

export interface MetadataOptions {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  keywords?: string[];
}

export interface PageMetadata {
  title: string;
  description: string;
  locale: Locale;
  canonical: string;
  alternates: {
    canonical: string;
    languages: Record<string, string>;
  };
  openGraph: {
    title: string;
    description: string;
    url: string;
    siteName: string;
    locale: string;
    alternateLocales: string[];
    type: "website" | "article" | "profile";
    publishedTime?: string;
    image: string;
    imageAlt: string;
  };
  twitter: {
    card: "summary_large_image";
    title: string;
    description: string;
    image: string;
  };
  robots: string;
  other: Record<string, string>;
  keywords: string[];
}

const OG_LOCALE_MAP: Record<Locale, string> = {
  en: "en_US",
  it: "it_IT",
  ar: "ar_AE",
};

const DEFAULT_KEYWORDS: Record<Locale, string[]> = {
  en: [
    "Jithin K",
    "Chief Innovation Officer",
    "Enterprise AI Strategy",
    "Multi-Agent Systems",
    "Autonomous Operations",
    "Enterprise Copilot Blueprint",
    "EU AI Act Governance",
    "UAE AI Strategy 2031",
    "Saudi Vision 2030 AI",
    "desertwhales.tech",
  ],
  it: [
    "Jithin K",
    "Chief Innovation Officer",
    "Strategia IA Aziendale",
    "Sistemi Multi-Agente",
    "Operazioni Autonome",
    "EU AI Act",
    "Transizione 5.0",
    "desertwhales.tech",
  ],
  ar: [
    "جيثين كيه",
    "الرئيس التنفيذي للابتكار",
    "استراتيجية الذكاء الاصطناعي المؤسسي",
    "الأنظمة متعددة الوكلاء",
    "العمليات المستقلة",
    "رؤية السعودية 2030",
    "استراتيجية الإمارات للذكاء الاصطناعي 2031",
    "desertwhales.tech",
  ],
};

export function stripLocalePrefix(path: string): string {
  let cleanPath = path.startsWith("/") ? path : `/${path}`;
  for (const loc of LOCALES) {
    if (cleanPath === `/${loc}`) {
      return "/";
    }
    if (cleanPath.startsWith(`/${loc}/`)) {
      return cleanPath.slice(loc.length + 1);
    }
  }
  return cleanPath;
}

export function constructMetadata({
  locale,
  title,
  description,
  path = "",
  type = "website",
  publishedTime,
  keywords,
}: MetadataOptions): PageMetadata {
  const baseUrl = getBaseUrl();
  const cleanPath = stripLocalePrefix(path || "/");
  const suffix = cleanPath === "/" ? "" : cleanPath;
  const localizedPath = `/${locale}${suffix}`;
  const canonicalUrl = normalizeCanonical(localizedPath, {
    siteURL: baseUrl,
    trailingSlash: "never",
    query: "strip",
  });

  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[loc] = `${baseUrl}/${loc}${suffix}`;
  }
  // GEO regional hreflang alternates (UAE, KSA, Italy, India)
  languages["en-AE"] = `${baseUrl}/en${suffix}`;
  languages["en-SA"] = `${baseUrl}/en${suffix}`;
  languages["en-IN"] = `${baseUrl}/en${suffix}`;
  languages["it-IT"] = `${baseUrl}/it${suffix}`;
  languages["ar-SA"] = `${baseUrl}/ar${suffix}`;
  languages["ar-AE"] = `${baseUrl}/ar${suffix}`;
  languages["x-default"] = `${baseUrl}/en${suffix}`;

  const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
  const ogImage = `${baseUrl}/og-image.svg`;
  const alternateLocales = LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE_MAP[l]);

  return {
    title: fullTitle,
    description,
    locale,
    canonical: canonicalUrl,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: `${siteConfig.name} — ${siteConfig.role[locale]}`,
      locale: OG_LOCALE_MAP[locale],
      alternateLocales,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      image: ogImage,
      imageAlt: `${siteConfig.name} — ${siteConfig.role[locale]}`,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      image: ogImage,
    },
    robots: "index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1",
    other: {
      "geo.region": locale === "it" ? "IT" : locale === "ar" ? "AE; SA" : "AE; SA; IT; IN",
      "geo.placename": "Palermo, Pagani, Dubai, Riyadh",
      "geo.position": "38.1157;13.3615",
      ICBM: "38.1157, 13.3615",
      "content-language": locale,
      author: siteConfig.name,
    },
    keywords: keywords && keywords.length > 0 ? keywords : DEFAULT_KEYWORDS[locale],
  };
}

/**
 * Serialize complete SEO, AEO, and GEO head tags for build-time SSG prerendering.
 */
export function renderHeadMetaTags(
  meta: PageMetadata,
  jsonLdPayloads: readonly Record<string, unknown>[]
): string {
  const tags: string[] = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="keywords" content="${escapeHtml(meta.keywords.join(", "))}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<meta name="googlebot" content="${escapeHtml(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
  ];

  for (const [hreflang, href] of Object.entries(meta.alternates.languages)) {
    tags.push(`<link rel="alternate" hreflang="${escapeHtml(hreflang)}" href="${escapeHtml(href)}" />`);
  }

  for (const [name, content] of Object.entries(meta.other)) {
    tags.push(`<meta name="${escapeHtml(name)}" content="${escapeHtml(content)}" />`);
  }

  // Open Graph
  tags.push(
    `<meta property="og:title" content="${escapeHtml(meta.openGraph.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.openGraph.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(meta.openGraph.url)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(meta.openGraph.siteName)}" />`,
    `<meta property="og:locale" content="${escapeHtml(meta.openGraph.locale)}" />`,
    `<meta property="og:type" content="${escapeHtml(meta.openGraph.type)}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.openGraph.image)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(meta.openGraph.imageAlt)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`
  );

  for (const altLoc of meta.openGraph.alternateLocales) {
    tags.push(`<meta property="og:locale:alternate" content="${escapeHtml(altLoc)}" />`);
  }
  if (meta.openGraph.publishedTime) {
    tags.push(
      `<meta property="article:published_time" content="${escapeHtml(meta.openGraph.publishedTime)}" />`
    );
  }

  // Twitter
  tags.push(
    `<meta name="twitter:card" content="${escapeHtml(meta.twitter.card)}" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.twitter.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.twitter.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(meta.twitter.image)}" />`
  );

  // JSON-LD Structured Data (SEO + AEO + GEO)
  for (const payload of jsonLdPayloads) {
    const safeJson = JSON.stringify(payload)
      .replace(/</g, "\\u003c")
      .replace(/>/g, "\\u003e")
      .replace(/&/g, "\\u0026");
    tags.push(`<script type="application/ld+json" data-zaakiy-seo="true">${safeJson}</script>`);
  }

  return tags.join("\n    ");
}

/**
 * Synchronize document <head>, lang, dir, canonical, hreflang, and JSON-LD on client navigation.
 */
export function applyClientHead(
  meta: PageMetadata,
  dir: "ltr" | "rtl",
  jsonLdPayloads: readonly Record<string, unknown>[]
): void {
  if (typeof document === "undefined") return;

  document.documentElement.lang = meta.locale;
  document.documentElement.dir = dir;
  document.title = meta.title;

  const setMeta = (attr: "name" | "property", key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  setMeta("name", "description", meta.description);
  setMeta("name", "keywords", meta.keywords.join(", "));
  setMeta("name", "robots", meta.robots);
  setMeta("property", "og:title", meta.openGraph.title);
  setMeta("property", "og:description", meta.openGraph.description);
  setMeta("property", "og:url", meta.openGraph.url);
  setMeta("property", "og:locale", meta.openGraph.locale);
  setMeta("property", "og:type", meta.openGraph.type);
  setMeta("name", "twitter:title", meta.twitter.title);
  setMeta("name", "twitter:description", meta.twitter.description);

  for (const [k, v] of Object.entries(meta.other)) {
    setMeta("name", k, v);
  }

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = meta.canonical;

  // Update JSON-LD scripts cleanly
  document.head.querySelectorAll('script[data-zaakiy-seo="true"]').forEach((node) => node.remove());
  for (const payload of jsonLdPayloads) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-zaakiy-seo", "true");
    script.textContent = JSON.stringify(payload);
    document.head.appendChild(script);
  }
}
