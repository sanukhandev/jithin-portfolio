import { describe, it, expect } from "vitest";
import { constructMetadata, getBaseUrl, renderHeadMetaTags } from "../src/lib/seo";
import {
  getPersonStructuredData,
  getWebSiteStructuredData,
  getOrganizationStructuredData,
  getTechArticleStructuredData,
  getBreadcrumbStructuredData,
  getFaqStructuredData,
  getPortfolioItemListStructuredData,
  getProfilePageStructuredData,
} from "../src/lib/structured-data";

describe("SEO, AEO & GEO Structured Data Specifications", () => {
  it("should construct valid metadata with canonical, hreflang, and regional GEO signals for all locales", () => {
    const meta = constructMetadata({
      locale: "en",
      title: "Designing what comes after.",
      description: "Executive AI Innovation portfolio.",
      path: "/en",
    });

    const baseUrl = getBaseUrl();
    expect(meta.alternates.canonical).toBe(`${baseUrl}/en`);
    expect(meta.alternates.languages["en"]).toBe(`${baseUrl}/en`);
    expect(meta.alternates.languages["it"]).toBe(`${baseUrl}/it`);
    expect(meta.alternates.languages["ar"]).toBe(`${baseUrl}/ar`);
    expect(meta.alternates.languages["x-default"]).toBe(`${baseUrl}/en`);

    expect(meta.alternates.languages["en-AE"]).toBe(`${baseUrl}/en`);
    expect(meta.alternates.languages["en-SA"]).toBe(`${baseUrl}/en`);
    expect(meta.alternates.languages["en-IN"]).toBe(`${baseUrl}/en`);
    expect(meta.alternates.languages["it-IT"]).toBe(`${baseUrl}/it`);
    expect(meta.alternates.languages["ar-SA"]).toBe(`${baseUrl}/ar`);
    expect(meta.alternates.languages["ar-AE"]).toBe(`${baseUrl}/ar`);

    expect(meta.other["geo.placename"]).toBe("Palermo, Pagani, Dubai, Riyadh");

    const headHtml = renderHeadMetaTags(meta, [getPersonStructuredData("en")]);
    expect(headHtml).toContain('rel="canonical"');
    expect(headHtml).toContain('hreflang="ar-AE"');
    expect(headHtml).toContain('application/ld+json');
  });

  it("should construct valid Person structured data with organization and regional scope", () => {
    const person = getPersonStructuredData("en");
    expect(person["@type"]).toBe("Person");
    expect(person.name).toBe("Jithin K");
    expect(person.jobTitle).toBe("Chief Innovation Officer");
    expect(person.worksFor.name).toBe("desertwhales.tech");
    expect(person.areaServed).toHaveLength(4);
    expect(person.areaServed.map((a) => a.identifier)).toEqual(["AE", "SA", "IT", "IN"]);
    expect((person as Record<string, unknown>).alumniOf).toBeUndefined();
    expect((person as Record<string, unknown>).award).toBeUndefined();
  });

  it("should construct valid Organization, WebSite, ProfilePage, FAQPage, and ItemList schemas", () => {
    const org = getOrganizationStructuredData();
    expect(org["@type"]).toBe("Organization");
    expect(org.areaServed).toEqual(["AE", "SA", "IT", "IN"]);

    const website = getWebSiteStructuredData("it");
    expect(website["@type"]).toBe("WebSite");
    expect(website.inLanguage).toBe("it");

    const profile = getProfilePageStructuredData("en");
    expect(profile["@type"]).toBe("ProfilePage");

    const faq = getFaqStructuredData("en");
    expect(faq["@type"]).toBe("FAQPage");
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(3);

    const list = getPortfolioItemListStructuredData("en");
    expect(list["@type"]).toBe("ItemList");
    expect(list.numberOfItems).toBeGreaterThanOrEqual(10);
  });

  it("should construct valid TechArticle with speakable AEO spec and BreadcrumbList", () => {
    const article = getTechArticleStructuredData({
      locale: "en",
      title: "Enterprise Copilot Blueprint",
      description: "Architecture for grounded enterprise assistance.",
      path: "/work/enterprise-copilot-blueprint",
    });
    expect(article["@type"]).toBe("TechArticle");
    expect(article.speakable["@type"]).toBe("SpeakableSpecification");

    const breadcrumbs = getBreadcrumbStructuredData({
      locale: "en",
      items: [
        { name: "Work", path: "" },
        { name: "Enterprise Copilot Blueprint", path: "/work/enterprise-copilot-blueprint" },
      ],
    });
    expect(breadcrumbs["@type"]).toBe("BreadcrumbList");
    expect(breadcrumbs.itemListElement).toHaveLength(2);
  });
});
