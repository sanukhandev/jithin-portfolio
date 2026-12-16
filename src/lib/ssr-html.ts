import { escapeHtml } from "@zaakiyjs/seo";
import type { RouteKind } from "./router";
import { getDictionarySync } from "../i18n/dictionaries";
import { siteConfig } from "../content/site";
import { pillars } from "../content/pillars";
import { approachStages } from "../content/approach";
import { caseStudies } from "../content/work";
import { insights } from "../content/insights";

/**
 * Generates semantic, crawler-readable, zero-JS-blocking initial HTML
 * for every pre-rendered route (SEO + AEO + GEO + instant FCP/LCP).
 * ZaakiyJS mounts into #app immediately on client load and takes over seamlessly.
 */
export function renderStaticRouteBody(route: RouteKind): string {
  const { locale } = route;
  const dict = getDictionarySync(locale);
  const esc = escapeHtml;

  const navHtml = `
    <header class="zk-header">
      <div class="zk-container">
        <div class="zk-header-inner">
          <a href="/${locale}" class="zk-brand"><span class="zk-brand-wordmark">${esc(siteConfig.name)}</span></a>
          <nav aria-label="Main Navigation" class="zk-nav-desktop">
            <a href="/${locale}#work" class="zk-nav-link">${esc(dict.nav.work)}</a>
            <a href="/${locale}#pillars" class="zk-nav-link">${esc(dict.nav.pillars)}</a>
            <a href="/${locale}#approach" class="zk-nav-link">${esc(dict.nav.approach)}</a>
            <a href="/${locale}#insights" class="zk-nav-link">${esc(dict.nav.insights)}</a>
            <a href="/${locale}#about" class="zk-nav-link">${esc(dict.nav.about)}</a>
            <a href="/${locale}#contact" class="zk-nav-link">${esc(dict.nav.contact)}</a>
          </nav>
        </div>
      </div>
    </header>`;

  let mainHtml = "";

  if (route.kind === "home") {
    const pillarsHtml = pillars
      .map(
        (p, i) => `
      <div class="zk-card glass-card-spatial">
        <div class="zk-card-top">
          <h3 class="zk-card-title">${esc(p.title[locale])}</h3>
          <span class="zk-card-index">0${i + 1}</span>
        </div>
        <p class="zk-card-body">${esc(p.summary[locale])}</p>
        <div class="zk-card-footer">
          <a href="/${locale}/pillars/${p.slug}" class="zk-inline-link">${esc(dict.pillars.readMore)}</a>
        </div>
      </div>`
      )
      .join("");

    const workHtml = caseStudies
      .map(
        (s, i) => `
      <article class="zk-case-card glass-card-spatial">
        <span class="zk-mono-label">CASE 0${i + 1} · ${esc(dict.work.badge)}</span>
        <h3 class="zk-case-title"><a href="/${locale}/work/${s.slug}">${esc(s.title[locale])}</a></h3>
        <p class="zk-case-tagline">${esc(s.tagline[locale])}</p>
        <p class="zk-case-summary">${esc(s.summary[locale])}</p>
        <a href="/${locale}/work/${s.slug}" class="zk-btn zk-btn-primary zk-btn-md">${esc(dict.work.viewDetails)}</a>
      </article>`
      )
      .join("");

    const approachHtml = approachStages
      .map(
        (st) => `
      <div class="zk-card glass-card-spatial">
        <h3 class="zk-card-title">${esc(st.step)} — ${esc(st.title[locale])}</h3>
        <p class="zk-stage-sub">${esc(st.subtitle[locale])}</p>
        <p class="zk-card-body">${esc(st.description[locale])}</p>
        <a href="/${locale}/approach/${st.slug}" class="zk-inline-link">${esc(dict.approach.readMore)}</a>
      </div>`
      )
      .join("");

    const insightsHtml = insights
      .map(
        (ins) => `
      <article class="zk-card glass-card-spatial">
        <h3 class="zk-insight-title"><a href="/${locale}/insights/${ins.slug}">${esc(ins.title[locale])}</a></h3>
        <p class="zk-card-body">${esc(ins.excerpt[locale])}</p>
        <a href="/${locale}/insights/${ins.slug}" class="zk-inline-link">${esc(dict.insights.readArticle)}</a>
      </article>`
      )
      .join("");

    mainHtml = `
      <section class="zk-hero" aria-labelledby="hero-title">
        <div class="zk-container">
          <p class="zk-eyebrow">${esc(siteConfig.eyebrow[locale])}</p>
          <h1 id="hero-title" class="zk-hero-title">${esc(dict.hero.title)}</h1>
          <p class="zk-hero-body">${esc(dict.hero.body)}</p>
          <div class="zk-hero-actions">
            <a href="/${locale}#work" class="zk-btn zk-btn-secondary zk-btn-lg">${esc(dict.hero.ctaPrimary)}</a>
            <a href="/${locale}#contact" class="zk-link-cta">${esc(dict.hero.ctaSecondary)}</a>
          </div>
        </div>
      </section>
      <section id="pillars" class="zk-section zk-section-surface"><div class="zk-container"><h2 class="zk-section-title">${esc(dict.pillars.heading)}</h2><div class="zk-grid-2">${pillarsHtml}</div></div></section>
      <section id="work" class="zk-section zk-section-raised"><div class="zk-container"><h2 class="zk-section-title">${esc(dict.work.heading)}</h2><div class="zk-stack-lg">${workHtml}</div></div></section>
      <section id="approach" class="zk-section zk-section-surface"><div class="zk-container"><h2 class="zk-section-title">${esc(dict.approach.heading)}</h2><div class="zk-grid-2">${approachHtml}</div></div></section>
      <section id="insights" class="zk-section zk-section-raised"><div class="zk-container"><h2 class="zk-section-title">${esc(dict.insights.heading)}</h2><div class="zk-grid-3">${insightsHtml}</div></div></section>
      <section id="about" class="zk-section zk-section-surface"><div class="zk-container"><h2 class="zk-section-title">${esc(dict.about.heading)}</h2><p class="zk-about-lead">${esc(dict.about.lead)}</p><p class="zk-about-para">${esc(dict.about.p1)}</p><a href="/${locale}/about" class="zk-btn zk-btn-secondary zk-btn-md">${esc(dict.about.readMore)}</a></div></section>
      <section id="contact" class="zk-section zk-section-surface"><div class="zk-container"><h2 class="zk-section-title">${esc(dict.contact.heading)}</h2><p class="zk-section-sub">${esc(dict.contact.subheading)}</p><p><a href="mailto:${esc(siteConfig.verifiedLinks.email || "")}">${esc(siteConfig.verifiedLinks.email || "")}</a></p></div></section>`;
  } else if (route.kind === "about") {
    mainHtml = `
      <article class="zk-detail-page"><div class="zk-container">
        <a href="/${locale}" class="zk-back-link">${esc(dict.about.backToHome)}</a>
        <h1 class="zk-detail-title">${esc(siteConfig.name)} — ${esc(siteConfig.role[locale])}</h1>
        <p class="zk-detail-lead">${esc(dict.about.lead)}</p>
        <p class="zk-body-lg">${esc(dict.about.p1)}</p>
        <p class="zk-body-muted">${esc(dict.about.p2)}</p>
      </div></article>`;
  } else if (route.kind === "pillar") {
    const p = pillars.find((x) => x.slug === route.slug);
    if (p) {
      mainHtml = `
        <article class="zk-detail-page"><div class="zk-container">
          <a href="/${locale}#pillars" class="zk-back-link">${esc(dict.pillars.backToPillars)}</a>
          <h1 class="zk-detail-title">${esc(p.title[locale])}</h1>
          <p class="zk-detail-lead">${esc(p.summary[locale])}</p>
          ${p.description ? `<p class="zk-body-lg">${esc(p.description[locale])}</p>` : ""}
        </div></article>`;
    }
  } else if (route.kind === "approach") {
    const st = approachStages.find((x) => x.slug === route.slug);
    if (st) {
      mainHtml = `
        <article class="zk-detail-page"><div class="zk-container">
          <a href="/${locale}#approach" class="zk-back-link">${esc(dict.approach.backToApproach)}</a>
          <h1 class="zk-detail-title">${esc(st.title[locale])}</h1>
          <p class="zk-stage-sub-lg">${esc(st.subtitle[locale])}</p>
          <p class="zk-detail-lead">${esc(st.description[locale])}</p>
          <p class="zk-body-lg">${esc(st.decisionGate[locale])}</p>
        </div></article>`;
    }
  } else if (route.kind === "work") {
    const s = caseStudies.find((x) => x.slug === route.slug);
    if (s) {
      mainHtml = `
        <article class="zk-detail-page"><div class="zk-container">
          <a href="/${locale}#work" class="zk-back-link">${esc(dict.work.backToWork)}</a>
          <h1 class="zk-detail-title">${esc(s.title[locale])}</h1>
          <p class="zk-detail-lead">${esc(s.tagline[locale])}</p>
          <p class="zk-body-lg">${esc(s.summary[locale])}</p>
          <p class="zk-body-muted">${esc(s.challenge[locale])}</p>
          <p class="zk-body-muted">${esc(s.architecture[locale])}</p>
        </div></article>`;
    }
  } else if (route.kind === "insight") {
    const a = insights.find((x) => x.slug === route.slug);
    if (a) {
      mainHtml = `
        <article class="zk-detail-page"><div class="zk-container">
          <a href="/${locale}#insights" class="zk-back-link">${esc(dict.insights.backToInsights)}</a>
          <h1 class="zk-detail-title">${esc(a.title[locale])}</h1>
          <p class="zk-detail-lead">${esc(a.excerpt[locale])}</p>
          ${a.paragraphs[locale].map((p) => `<p class="zk-body-lg">${esc(p)}</p>`).join("")}
        </div></article>`;
    }
  } else {
    mainHtml = `
      <section class="zk-not-found"><div class="zk-container">
        <h1 class="zk-detail-title">${esc(dict.notFound.title)}</h1>
        <p class="zk-detail-lead">${esc(dict.notFound.description)}</p>
        <a href="/${locale}" class="zk-btn zk-btn-primary zk-btn-md">${esc(dict.notFound.backHome)}</a>
      </div></section>`;
  }

  return `<div class="zk-app-shell"><a href="#main-content" class="zk-skip-link">${esc(dict.nav.skipLink)}</a>${navHtml}<main id="main-content" class="zk-main">${mainHtml}</main><footer class="zk-footer"><div class="zk-container"><p>© ${new Date().getFullYear()} ${esc(siteConfig.name)}, CIO. All rights reserved to desertwhales.tech.</p></div></footer></div>`;
}
