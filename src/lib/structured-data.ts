import type { Locale } from "../types/content";
import { siteConfig } from "../content/site";
import { pillars } from "../content/pillars";
import { caseStudies } from "../content/work";
import { insights } from "../content/insights";
import { getBaseUrl } from "./seo";

export function getPersonStructuredData(locale: Locale) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: siteConfig.name,
    jobTitle: siteConfig.role[locale],
    description: siteConfig.heroMission[locale],
    url: `${baseUrl}/${locale}`,
    image: `${baseUrl}/og-image.svg`,
    email: siteConfig.verifiedLinks.email,
    telephone: siteConfig.phone,
    availableLanguage: ["English", "Italian", "Arabic"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Palermo & Pagani",
      addressCountry: "IT",
    },
    worksFor: {
      "@type": "Organization",
      "@id": "https://desertwhales.tech/#organization",
      name: siteConfig.company.name,
      url: siteConfig.company.url,
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "Chief Innovation Officer",
      occupationalCategory: "11-1011.00",
      skills: [
        "Executive AI Strategy",
        "Multi-Agent System Architecture",
        "Enterprise Transformation",
        "Autonomous Operations Layer",
        "EU AI Act Governance",
        "GCC Sovereign AI Strategy",
      ],
    },
    areaServed: [
      { "@type": "Country", name: "United Arab Emirates", identifier: "AE" },
      { "@type": "Country", name: "Saudi Arabia", identifier: "SA" },
      { "@type": "Country", name: "Italy", identifier: "IT" },
      { "@type": "Country", name: "India", identifier: "IN" },
    ],
    knowsAbout: [
      "Artificial Intelligence Transformation",
      "Multi-Agent System Orchestration",
      "Enterprise Copilot Blueprint",
      "Autonomous Operations Layer",
      "European Union AI Act Compliance",
      "Sovereign AI Infrastructure GCC",
      "Saudi Vision 2030 AI Modernization",
      "AI Opportunity Qualification Radar",
      "Deterministic Enterprise RAG",
    ],
  };
}

export function getOrganizationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://desertwhales.tech/#organization",
    name: siteConfig.company.name,
    url: siteConfig.company.url,
    areaServed: ["AE", "SA", "IT", "IN"],
  };
}

export function getWebSiteStructuredData(locale: Locale) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: `${siteConfig.name} — ${siteConfig.role[locale]}`,
    url: `${baseUrl}/${locale}`,
    inLanguage: locale,
    description: siteConfig.heroMission[locale],
    publisher: {
      "@type": "Organization",
      "@id": "https://desertwhales.tech/#organization",
      name: siteConfig.company.name,
      url: siteConfig.company.url,
    },
  };
}

export function getProfilePageStructuredData(locale: Locale) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${baseUrl}/${locale}/about#profile`,
    url: `${baseUrl}/${locale}/about`,
    inLanguage: locale,
    name: `${siteConfig.name} — ${siteConfig.role[locale]}`,
    mainEntity: { "@id": `${baseUrl}/#person` },
  };
}

export function getTechArticleStructuredData({
  locale,
  title,
  description,
  path,
  datePublished,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  datePublished?: string;
}) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    url: `${baseUrl}/${locale}${path}`,
    inLanguage: locale,
    ...(datePublished ? { datePublished } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["article h1", "article p"],
    },
    author: {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role[locale],
      url: `${baseUrl}/${locale}`,
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://desertwhales.tech/#organization",
      name: siteConfig.company.name,
      url: siteConfig.company.url,
    },
  };
}

export function getBreadcrumbStructuredData({
  locale,
  items,
}: {
  locale: Locale;
  items: { name: string; path: string }[];
}) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}/${locale}${item.path}`,
    })),
  };
}

export function getFaqStructuredData(locale: Locale) {
  const faqByLocale: Record<Locale, Array<{ q: string; a: string }>> = {
    en: [
      {
        q: "What is Jithin K's executive role?",
        a: "Jithin K serves as Chief Innovation Officer (CIO) at desertwhales.tech, focusing on AI-led enterprise transformation, multi-agent systems, autonomous operations, and responsible AI governance.",
      },
      {
        q: "How does a Chief Innovation Officer differ from a Chief Information Officer?",
        a: "While a Chief Information Officer focuses on internal IT infrastructure maintenance, a Chief Innovation Officer operates at the intersection of emerging AI architectures, strategic product design, and new enterprise value creation.",
      },
      {
        q: "Which regions and regulatory frameworks are covered?",
        a: "Strategic advisory and architectures span the United Arab Emirates (UAE), Kingdom of Saudi Arabia (KSA), Italy & the European Union (EU AI Act), and India.",
      },
      {
        q: "Are the architecture case studies verified client engagements?",
        a: "No. All architecture blueprints and case studies in this portfolio are explicitly labeled as illustrative concept models designed to demonstrate enterprise AI system design capabilities.",
      },
    ],
    it: [
      {
        q: "Qual è il ruolo direzionale di Jithin K?",
        a: "Jithin K è Chief Innovation Officer (CIO) presso desertwhales.tech, focalizzato su trasformazione aziendale guidata dall'IA, sistemi multi-agente, operazioni autonome e governance responsabile.",
      },
      {
        q: "In cosa si differenzia un Chief Innovation Officer da un Chief Information Officer?",
        a: "Mentre il Chief Information Officer gestisce l'infrastruttura IT interna, il Chief Innovation Officer opera all'intersezione tra architetture IA emergenti, strategia e creazione di nuovo valore aziendale.",
      },
      {
        q: "Quali aree geografiche e normative sono coperte?",
        a: "La presenza operativa copre Emirati Arabi Uniti (UAE), Arabia Saudita (KSA), Italia e Unione Europea (EU AI Act, Transizione 5.0) e India.",
      },
    ],
    ar: [
      {
        q: "ما هو الدور التنفيذي لـ جيثين كيه؟",
        a: "يشغل جيثين كيه منصب الرئيس التنفيذي للابتكار في desertwhales.tech، مع التركيز على التحول المؤسسي بالذكاء الاصطناعي والأنظمة متعددة الوكلاء والعمليات المستقلة والحوكمة المسؤولة.",
      },
      {
        q: "ما هي المناطق الجغرافية والأطر التنظيمية التي يغطيها؟",
        a: "يمتد النطاق الاستراتيجي عبر الإمارات العربية المتحدة، والمملكة العربية السعودية (رؤية 2030)، وإيطاليا والاتحاد الأوروبي (قانون الذكاء الاصطناعي الأوروبي)، والهند.",
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faqByLocale[locale].map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function getPortfolioItemListStructuredData(locale: Locale) {
  const baseUrl = getBaseUrl();
  const entries = [
    ...pillars.map((p) => ({ name: p.title[locale], url: `${baseUrl}/${locale}/pillars/${p.slug}` })),
    ...caseStudies.map((c) => ({ name: c.title[locale], url: `${baseUrl}/${locale}/work/${c.slug}` })),
    ...insights.map((i) => ({ name: i.title[locale], url: `${baseUrl}/${locale}/insights/${i.slug}` })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} — ${siteConfig.role[locale]} Blueprints & Perspectives`,
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      url: entry.url,
    })),
  };
}
