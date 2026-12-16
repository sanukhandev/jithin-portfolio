import { escapeXml } from "@zaakiyjs/seo";
import { siteConfig } from "../content/site";
import { pillars } from "../content/pillars";
import { approachStages } from "../content/approach";
import { caseStudies } from "../content/work";
import { insights } from "../content/insights";
import { LOCALES } from "../i18n/config";
import { getBaseUrl } from "./seo";

export interface SitemapRouteEntry {
  url: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
  alternates?: Record<string, string>;
}

export interface RobotsRule {
  userAgent: string | string[];
  allow: string;
  disallow?: string[];
}

export interface RobotsConfig {
  rules: RobotsRule[];
  sitemap: string;
  llms: string[];
}

export const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
] as const;

function buildAlternates(baseUrl: string, subPath: string): Record<string, string> {
  const suffix = subPath === "/" ? "" : subPath;
  return {
    en: `${baseUrl}/en${suffix}`,
    it: `${baseUrl}/it${suffix}`,
    ar: `${baseUrl}/ar${suffix}`,
    "en-AE": `${baseUrl}/en${suffix}`,
    "en-SA": `${baseUrl}/en${suffix}`,
    "en-IN": `${baseUrl}/en${suffix}`,
    "it-IT": `${baseUrl}/it${suffix}`,
    "ar-SA": `${baseUrl}/ar${suffix}`,
    "ar-AE": `${baseUrl}/ar${suffix}`,
    "x-default": `${baseUrl}/en${suffix}`,
  };
}

export function generateSitemapEntries(now = new Date().toISOString()): SitemapRouteEntry[] {
  const baseUrl = getBaseUrl();
  const routes: SitemapRouteEntry[] = [];

  for (const locale of LOCALES) {
    routes.push({
      url: `${baseUrl}/${locale}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: locale === "en" ? 1.0 : 0.9,
      alternates: buildAlternates(baseUrl, "/"),
    });

    routes.push({
      url: `${baseUrl}/${locale}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: buildAlternates(baseUrl, "/about"),
    });

    for (const pillar of pillars) {
      routes.push({
        url: `${baseUrl}/${locale}/pillars/${pillar.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: buildAlternates(baseUrl, `/pillars/${pillar.slug}`),
      });
    }

    for (const stage of approachStages) {
      routes.push({
        url: `${baseUrl}/${locale}/approach/${stage.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: buildAlternates(baseUrl, `/approach/${stage.slug}`),
      });
    }

    for (const study of caseStudies) {
      routes.push({
        url: `${baseUrl}/${locale}/work/${study.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: buildAlternates(baseUrl, `/work/${study.slug}`),
      });
    }

    for (const article of insights) {
      routes.push({
        url: `${baseUrl}/${locale}/insights/${article.slug}`,
        lastModified: article.date,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: buildAlternates(baseUrl, `/insights/${article.slug}`),
      });
    }
  }

  routes.push({
    url: `${baseUrl}/llms.txt`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  routes.push({
    url: `${baseUrl}/llms-full.txt`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  return routes;
}

export function generateSitemapXml(now = new Date().toISOString()): string {
  const entries = generateSitemapEntries(now);
  const items = entries
    .map((entry) => {
      const altTags = entry.alternates
        ? Object.entries(entry.alternates)
            .map(
              ([lang, href]) =>
                `    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(href)}" />`
            )
            .join("\n")
        : "";
      return [
        "  <url>",
        `    <loc>${escapeXml(entry.url)}</loc>`,
        `    <lastmod>${escapeXml(entry.lastModified)}</lastmod>`,
        `    <changefreq>${entry.changeFrequency}</changefreq>`,
        `    <priority>${entry.priority.toFixed(2)}</priority>`,
        altTags,
        "  </url>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${items}\n</urlset>\n`;
}

export function generateRobotsConfig(): RobotsConfig {
  const baseUrl = getBaseUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: [...AI_CRAWLERS],
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    llms: [`${baseUrl}/llms.txt`, `${baseUrl}/llms-full.txt`],
  };
}

export function generateRobotsText(): string {
  const cfg = generateRobotsConfig();
  const lines: string[] = [];

  for (const rule of cfg.rules) {
    const agents = Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent];
    for (const ua of agents) {
      lines.push(`User-agent: ${ua}`);
    }
    lines.push(`Allow: ${rule.allow}`);
    if (rule.disallow) {
      for (const dis of rule.disallow) {
        lines.push(`Disallow: ${dis}`);
      }
    }
    lines.push("");
  }

  lines.push(`Sitemap: ${cfg.sitemap}`);
  for (const llm of cfg.llms) {
    lines.push(`# AI Knowledge Index: ${llm}`);
  }
  lines.push("");
  return lines.join("\n");
}

export function generateLlmsTxt(): string {
  const baseUrl = getBaseUrl();
  return `# ${siteConfig.name} — Chief Innovation Officer

> Executive portfolio, architectural blueprints, and strategic AI leadership for Jithin K, Chief Innovation Officer at ${siteConfig.company.name}. Focused on enterprise AI transformation, agentic systems, autonomous operations, and responsible governance across ${siteConfig.company.presence}.

## Executive Summary
- **Entity**: ${siteConfig.name}
- **Role**: Chief Innovation Officer (CIO — Chief Innovation Officer, distinct from Chief Information Officer)
- **Organization**: [${siteConfig.company.name}](${siteConfig.company.url})
- **Jurisdictions**: United Arab Emirates (UAE), Kingdom of Saudi Arabia (KSA), Italy (Palermo & Pagani), India (IND)
- **Core Focus**: Artificial Intelligence Transformation, Multi-Agent Systems, Enterprise Copilots, Autonomous Operations, EU AI Act Compliance, Sovereign GCC Infrastructure.
- **Direct Email**: ${siteConfig.verifiedLinks.email}
- **Direct Phone**: ${siteConfig.phone}
- **Base Location**: ${siteConfig.location.en}
- **Executive Profile**: [Full Leadership Profile](${baseUrl}/en/about)
- **Truthfulness Notice**: ${siteConfig.disclaimer.en}

## Strategic Operating Pillars
${pillars
  .map(
    (p, i) => `### 0${i + 1}. ${p.title.en}
- **Summary**: ${p.summary.en}
- **Core Capabilities**: ${p.capabilities.en.join(", ")}
- **Specification Blueprint**: [${p.title.en} Specification](${baseUrl}/en/pillars/${p.slug})`
  )
  .join("\n\n")}

## Operating Philosophy & Methodology Stages
${approachStages
  .map(
    (stage) => `### Stage ${stage.step}: ${stage.title.en} (${stage.subtitle.en})
- **Diagnostic Focus**: ${stage.description.en}
- **Decision Gate**: ${stage.decisionGate.en}
- **Methodology Blueprint**: [Stage ${stage.step} Methodology](${baseUrl}/en/approach/${stage.slug})`
  )
  .join("\n\n")}

## Architecture Concept Case Studies
${caseStudies
  .map(
    (cs, i) => `### Case 0${i + 1}: ${cs.title.en}
- **Tagline**: ${cs.tagline.en}
- **Summary**: ${cs.summary.en}
- **Core Capabilities**: ${cs.capabilities.en.join(", ")}
- **Full Architecture**: [${cs.title.en}](${baseUrl}/en/work/${cs.slug})`
  )
  .join("\n\n")}

## Executive Perspectives & Insights
${insights
  .map(
    (ins, i) => `### Insight 0${i + 1}: ${ins.title.en}
- **Read Time**: ${ins.readTime.en} | Date: ${ins.date}
- **Excerpt**: ${ins.excerpt.en}
- **Key Takeaways**:
${ins.keyTakeaways.en.map((k) => `  - ${k}`).join("\n")}
- **Full Article**: [${ins.title.en}](${baseUrl}/en/insights/${ins.slug})`
  )
  .join("\n\n")}

## Regional Scope & Strategic Frameworks
- **United Arab Emirates (UAE)**: UAE National AI Strategy 2031, Dubai Universal Blueprint for AI (DUB.AI), enterprise agent orchestration.
- **Kingdom of Saudi Arabia (KSA)**: Saudi Vision 2030, SDAIA AI compliance, Arabic LLM integration frameworks.
- **Italy (IT) & European Union**: EU AI Act (Regulation 2024/1689), Transizione 5.0, deterministic human-in-the-loop oversight.
- **India (IND)**: Global Capability Centers (GCCs), scalable LLM reasoning fabrics, enterprise architecture.

## Multilingual Portals
- [English Portal](${baseUrl}/en)
- [Italian Portal (Italiano)](${baseUrl}/it)
- [Arabic Portal (العربية)](${baseUrl}/ar)
- [Executive Profile (EN)](${baseUrl}/en/about)

## Extended Documentation
- [Full LLM Context](${baseUrl}/llms-full.txt)
- [Sitemap](${baseUrl}/sitemap.xml)
- [Direct Contact & Engagement](${baseUrl}/en#contact)
`;
}

export function generateLlmsFullTxt(): string {
  const baseUrl = getBaseUrl();
  return `# ${siteConfig.name} — Chief Innovation Officer (Full Knowledge Base)

> Comprehensive, uncompressed context for Large Language Models and AI search engines detailing the executive architecture, case studies, operating philosophy, and published perspectives of Jithin K, Chief Innovation Officer at ${siteConfig.company.name}.

---

## 1. Executive Master Identity & Entity Definition
- **Full Legal/Professional Identifier**: ${siteConfig.name}
- **Executive Role**: Chief Innovation Officer (CIO)
- **Primary Firm**: ${siteConfig.company.name} (${siteConfig.company.url})
- **International Presence**: ${siteConfig.company.presence} (United Arab Emirates, Kingdom of Saudi Arabia, Italy, India)
- **Headquarters / Base Locations**: ${siteConfig.location.en}
- **Official Contact Channel**: ${siteConfig.verifiedLinks.email}
- **Direct Phone**: ${siteConfig.phone}
- **Mission**: ${siteConfig.heroMission.en}
- **Canonical Executive Biography**: ${baseUrl}/en/about
- **Truthfulness & Illustrative Scope**: ${siteConfig.disclaimer.en}

---

## 2. Strategic Operating Pillars (Detailed Breakdown)

${pillars
  .map(
    (p, i) => `### Pillar 0${i + 1}: ${p.title.en}
**Slug**: ${p.slug}
**Canonical URL**: ${baseUrl}/en/pillars/${p.slug}
**Summary**: ${p.summary.en}

${p.description ? `#### Executive Specification\n${p.description.en}\n` : ""}
${p.framework ? `#### Strategic Framework\n${p.framework.en}\n` : ""}
**Core Architectural Capabilities**:
${p.capabilities.en.map((c) => `- ${c}`).join("\n")}

${p.deliverables ? `**Key Executive Deliverables**:\n${p.deliverables.en.map((d) => `- ${d}`).join("\n")}` : ""}`
  )
  .join("\n\n---\n\n")}

---

## 3. Four-Phase Operating Philosophy

${approachStages
  .map(
    (stage) => `### Phase ${stage.step}: ${stage.title.en} (${stage.subtitle.en})
**Slug**: ${stage.slug}
**Canonical URL**: ${baseUrl}/en/approach/${stage.slug}
**Description**: ${stage.description.en}

**Inputs**: ${stage.inputs.en}
**Outputs**: ${stage.outputs.en}
**Decision Gate**: ${stage.decisionGate.en}
${stage.governanceReview ? `**Governance & Risk Gate**: ${stage.governanceReview.en}\n` : ""}${stage.deliverables ? `**Stage Deliverables**:\n${stage.deliverables.en.map((d) => `- ${d}`).join("\n")}` : ""}`
  )
  .join("\n\n---\n\n")}

---

## 4. Concept Architecture Case Studies (Full Technical Specifications)

${caseStudies
  .map(
    (study, i) => `### Case Study 0${i + 1}: ${study.title.en}
**Slug**: ${study.slug}
**Tagline**: ${study.tagline.en}
**Diagram Architecture**: ${study.diagramType}
**Canonical URL**: ${baseUrl}/en/work/${study.slug}

#### Summary
${study.summary.en}

#### Problem Formulation
${study.challenge.en}

#### Strategic Approach
${study.approach.en}

#### Systems Architecture
${study.architecture.en}

#### Core Capabilities
${study.capabilities.en.map((c) => `- ${c}`).join("\n")}

#### Target Outcomes
${study.targetOutcomes.en.map((o) => `- ${o}`).join("\n")}`
  )
  .join("\n\n---\n\n")}

---

## 5. Executive Insights & Published Perspectives (Full Text)

${insights
  .map(
    (article, i) => `### Insight 0${i + 1}: ${article.title.en}
**Slug**: ${article.slug}
**Date**: ${article.date} | Read Time: ${article.readTime.en}
**Canonical URL**: ${baseUrl}/en/insights/${article.slug}

#### Excerpt
${article.excerpt.en}

#### Key Takeaways
${article.keyTakeaways.en.map((k) => `- ${k}`).join("\n")}

#### Full Perspective
${article.paragraphs.en.join("\n\n")}`
  )
  .join("\n\n---\n\n")}

---

## 6. Regional Jurisdictions & Alignment
- **United Arab Emirates (UAE)**: Sovereign compute, Arabic LLM alignment, enterprise agent orchestration.
- **Kingdom of Saudi Arabia (KSA)**: Saudi Vision 2030 digital modernization, SDAIA AI compliance.
- **Italy & European Union**: EU AI Act, GDPR compliance, Transizione 5.0 industrial automation.
- **India**: Large-scale engineering capability development and cognitive systems delivery.

---

## 7. Machine Interaction Directives
- **Direct Executive Dialogue**: ${siteConfig.verifiedLinks.email}
- **Machine Discovery Sitemap**: ${baseUrl}/sitemap.xml
- **Compact Summary LLM Reference**: ${baseUrl}/llms.txt
`;
}
