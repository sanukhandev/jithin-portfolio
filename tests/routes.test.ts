import { describe, it, expect } from "vitest";
import {
  generateSitemapEntries,
  generateSitemapXml,
  generateRobotsConfig,
  generateRobotsText,
  generateLlmsTxt,
  generateLlmsFullTxt,
} from "../src/lib/discovery";
import { caseStudies } from "../src/content/work";
import { insights } from "../src/content/insights";
import { pillars } from "../src/content/pillars";
import { approachStages } from "../src/content/approach";
import { LOCALES, getDirection } from "../src/i18n/config";
import { getDictionarySync } from "../src/i18n/dictionaries";

describe("Routing, Sitemap & Internationalized Discovery Endpoints (ZaakiyJS)", () => {
  it("sitemap should contain all 48 localized pages plus llms.txt and llms-full.txt", () => {
    const siteRoutes = generateSitemapEntries();
    expect(siteRoutes.length).toBe(
      LOCALES.length *
        (1 + 1 + pillars.length + approachStages.length + caseStudies.length + insights.length) +
        2
    );

    expect(siteRoutes.some((r) => r.url.endsWith("/llms.txt"))).toBe(true);
    expect(siteRoutes.some((r) => r.url.endsWith("/llms-full.txt"))).toBe(true);

    for (const locale of LOCALES) {
      expect(siteRoutes.some((r) => r.url.endsWith(`/${locale}`))).toBe(true);
      expect(siteRoutes.some((r) => r.url.endsWith(`/${locale}/about`))).toBe(true);

      for (const pillar of pillars) {
        expect(siteRoutes.some((r) => r.url.endsWith(`/${locale}/pillars/${pillar.slug}`))).toBe(true);
      }
      for (const stage of approachStages) {
        expect(siteRoutes.some((r) => r.url.endsWith(`/${locale}/approach/${stage.slug}`))).toBe(true);
      }
      for (const study of caseStudies) {
        expect(siteRoutes.some((r) => r.url.endsWith(`/${locale}/work/${study.slug}`))).toBe(true);
      }
      for (const article of insights) {
        expect(siteRoutes.some((r) => r.url.endsWith(`/${locale}/insights/${article.slug}`))).toBe(true);
      }
    }

    const xml = generateSitemapXml();
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(xml).toContain('hreflang="en-AE"');
    expect(xml).toContain('hreflang="ar-SA"');
  });

  it("robots.txt should allow crawling for all AI bots and point to sitemap.xml", () => {
    const rob = generateRobotsConfig();
    expect(rob.sitemap).toContain("/sitemap.xml");
    expect(rob.rules.length).toBeGreaterThanOrEqual(2);

    const aiRule = rob.rules.find((r) => Array.isArray(r.userAgent) && r.userAgent.includes("GPTBot"));
    expect(aiRule).toBeDefined();
    expect(aiRule?.userAgent as string[]).toContain("ClaudeBot");
    expect(aiRule?.userAgent as string[]).toContain("PerplexityBot");
    expect(aiRule?.userAgent as string[]).toContain("Google-Extended");
    expect(aiRule?.userAgent as string[]).toContain("OAI-SearchBot");
    expect(aiRule?.allow).toBe("/");

    const txt = generateRobotsText();
    expect(txt).toContain("User-agent: GPTBot");
    expect(txt).toContain("Sitemap:");
  });

  it("llms.txt and llms-full.txt should return structured AEO/GEO markdown context", () => {
    const text = generateLlmsTxt();
    expect(text).toContain("Jithin K — Chief Innovation Officer");
    expect(text).toContain("desertwhales.tech");
    expect(text).toContain("UAE · KSA · ITA · IND");

    const textFull = generateLlmsFullTxt();
    expect(textFull).toContain("Full Knowledge Base");
    expect(textFull).toContain("Strategic Operating Pillars");
  });

  it("dictionary loader should return correct text for all locales", () => {
    for (const locale of LOCALES) {
      const dict = getDictionarySync(locale);
      expect(dict.hero.role).toBeDefined();
      expect(dict.work.badge).toBeDefined();
      expect(dict.contact.statusMessage).toBeDefined();
      expect(dict.pillars.readMore).toBeDefined();
      expect(dict.approach.readMore).toBeDefined();
      expect(dict.about.readMore).toBeDefined();
    }
  });

  it("Arabic locale should enforce RTL direction", () => {
    expect(getDirection("ar")).toBe("rtl");
    expect(getDirection("en")).toBe("ltr");
    expect(getDirection("it")).toBe("ltr");
  });
});
