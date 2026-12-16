import type { Locale } from "../types/content";
import type { Dictionary } from "../i18n/dictionaries";
import { siteConfig } from "../content/site";
import { pillars } from "../content/pillars";
import { approachStages } from "../content/approach";
import { caseStudies } from "../content/work";
import { insights } from "../content/insights";
import { bindSafeHref, handleClientLinkClick } from "../lib/router";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  BuildingIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PillarIcon,
  StageIcon,
} from "../components/ui/Icons";
import { CaseSchematic } from "../components/ui/Schematics";

const REGIONAL_JURISDICTIONS = [
  {
    country: {
      en: "United Arab Emirates",
      it: "Emirati Arabi Uniti",
      ar: "الإمارات العربية المتحدة",
    },
    code: "AE",
    hubs: "Dubai · Abu Dhabi",
    focus: {
      en: "Sovereign compute alignment, bilingual Arabic/English agent architectures, and autonomous government efficiency frameworks.",
      it: "Allineamento al calcolo sovrano, architetture di agenti bilingui arabo/inglese e framework per l'efficienza della PA autonoma.",
      ar: "التوافق مع الحوسبة السيادية، ومعمارية الوكلاء ثنائية اللغة (عربي/إنجليزي)، وأطر كفاءة العمل الحكومي المستقل.",
    },
  },
  {
    country: {
      en: "Kingdom of Saudi Arabia",
      it: "Regno dell'Arabia Saudita",
      ar: "المملكة العربية السعودية",
    },
    code: "SA",
    hubs: "Riyadh",
    focus: {
      en: "Vision 2030 digital modernization, enterprise AI capital allocation, and public-private transformation partnerships.",
      it: "Modernizzazione digitale Vision 2030, allocazione del capitale per l'IA aziendale e partnership di trasformazione pubblico-privato.",
      ar: "التحديث الرقمي لرؤية 2030، وتخصيص رأس مال الذكاء الاصطناعي المؤسسي، وشراكات التحول بين القطاعين العام والخاص.",
    },
  },
  {
    country: {
      en: "Italy & European Union",
      it: "Italia e Unione Europea",
      ar: "إيطاليا والاتحاد الأوروبي",
    },
    code: "IT",
    hubs: "Palermo & Pagani",
    focus: {
      en: "EU AI Act regulatory compliance, algorithmic auditability, GDPR data residency, and intelligent industrial automation.",
      it: "Conformità all'EU AI Act, auditabilità algoritmica, sovranità dei dati GDPR e automazione industriale avanzata.",
      ar: "الامتثال لقانون الذكاء الاصطناعي الأوروبي، وقابلية التدقيق الخوارزمي، وسيادة بيانات GDPR، والأتمتة الصناعية المتقدمة.",
    },
  },
  {
    country: {
      en: "India & Asia-Pacific",
      it: "India e Asia-Pacifico",
      ar: "الهند وآسيا والمحيط الهادئ",
    },
    code: "IN",
    hubs: "Technology Corridors",
    focus: {
      en: "Large-scale engineering capability development, high-throughput cognitive systems, and global delivery execution.",
      it: "Sviluppo di capacità ingegneristiche su larga scala, sistemi cognitivi ad alto throughput ed esecuzione su scala globale.",
      ar: "بناء القدرات الهندسية واسعة النطاق، والأنظمة الإدراكية عالية الكفاءة، والتنفيذ والتسليم على المستوى العالمي.",
    },
  },
];

export function AboutDetailView(props: { locale: Locale; dict: Dictionary }) {
  const { locale, dict } = props;
  const principles = dict.about.principles.map((p, idx) => ({
    key: `ab-p-${idx}`,
    num: `0${idx + 1}`,
    title: p.title,
    description: p.description,
  }));
  return (
    <article class="zk-detail-page">
      <div class="zk-container">
        <div class="zk-back-wrap">
          <a
            href="/"
            ref={bindSafeHref(`/${locale}`)}
            onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${locale}`)}
            class="zk-back-link"
          >
            <ArrowLeftIcon size={14} />
            <span>{dict.about.backToHome}</span>
          </a>
        </div>

        <header class="zk-detail-header">
          <div class="zk-detail-meta-row">
            <span class="zk-eyebrow">{dict.about.eyebrow}</span>
            <span class="zk-mono-muted">·</span>
            <span class="zk-mono-strong">{siteConfig.company.presence}</span>
          </div>
          <h1 class="zk-detail-title">{siteConfig.name}</h1>
          <p class="zk-detail-lead">{dict.about.lead}</p>
          <div class="zk-pill-row">
            <span class="zk-pill">{siteConfig.role[locale]}</span>
            <span class="zk-pill zk-pill-muted">{siteConfig.company.name}</span>
          </div>
        </header>

        <div class="zk-detail-grid">
          <div class="zk-detail-main">
            <section aria-labelledby="bio-heading" class="zk-detail-block">
              <h2 id="bio-heading" class="zk-detail-h2">
                {dict.about.fullBioTitle}
              </h2>
              <div class="zk-panel-box">
                <p class="zk-body-lg">{dict.about.p1}</p>
                <p class="zk-body-muted">{dict.about.p2}</p>
              </div>
              <div class="zk-card glass-card-spatial">
                <h3 class="zk-card-title">The Chief Innovation Officer Role</h3>
                <p class="zk-card-body">
                  Unlike a traditional Chief Information Officer focused on keeping internal IT systems running, a Chief Innovation Officer works where new technology, product design, and business growth meet.
                </p>
                <p class="zk-card-body">
                  With clear stage-by-stage validation, teams move past ad-hoc experiments and build lasting capabilities that pay off across markets.
                </p>
              </div>
            </section>

            <section aria-labelledby="regional-heading" class="zk-detail-block">
              <h2 id="regional-heading" class="zk-detail-h2">
                {dict.about.regionalScopeTitle}
              </h2>
              <p class="zk-body-muted">{dict.about.regionalScopeSubtitle}</p>
              <div class="zk-grid-2">
                {REGIONAL_JURISDICTIONS.map((reg) => (
                  <div key={reg.code} class="zk-card glass-card-spatial">
                    <div class="zk-reg-head">
                      <span class="zk-reg-name">{reg.country[locale]}</span>
                      <span class="zk-badge">{reg.code}</span>
                    </div>
                    <span class="zk-mono-muted zk-block-mb">{reg.hubs}</span>
                    <p class="zk-card-body">{reg.focus[locale]}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="principles-heading" class="zk-detail-block">
              <h2 id="principles-heading" class="zk-detail-h2">
                {dict.about.principlesHeading}
              </h2>
              <div class="zk-grid-2">
                {principles.map((p) => (
                  <div key={p.key} class="zk-panel-box">
                    <div class="zk-principle-head">
                      <span class="zk-mono-muted">{p.num}</span>
                      <h4 class="zk-principle-title">{p.title}</h4>
                    </div>
                    <p class="zk-principle-desc">{p.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside class="zk-detail-aside">
            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">Executive Channels</span>
              <div class="zk-channel-list">
                <div class="zk-channel-item">
                  <MailIcon size={16} />
                  <div>
                    <span class="zk-coord-label">Email</span>
                    <a href="mailto:jithinkjacob@live.it" class="zk-comm-link">
                      {siteConfig.verifiedLinks.email}
                    </a>
                  </div>
                </div>
                <div class="zk-channel-item">
                  <PhoneIcon size={16} />
                  <div>
                    <span class="zk-coord-label">Direct Line</span>
                    <span class="zk-comm-val">{siteConfig.phone}</span>
                  </div>
                </div>
                <div class="zk-channel-item">
                  <BuildingIcon size={16} />
                  <div>
                    <span class="zk-coord-label">Entity</span>
                    <a
                      href="https://desertwhales.tech"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="zk-comm-link"
                    >
                      {siteConfig.company.name}
                    </a>
                  </div>
                </div>
                <div class="zk-channel-item">
                  <MapPinIcon size={16} />
                  <div>
                    <span class="zk-coord-label">Location</span>
                    <span class="zk-comm-val">{siteConfig.location[locale]}</span>
                  </div>
                </div>
              </div>
              <div class="zk-aside-cta">
                <a
                  href="#contact"
                  ref={bindSafeHref(`/${locale}#contact`)}
                  onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${locale}#contact`)}
                  class="zk-btn zk-btn-primary zk-btn-md zk-btn-full glass-button-spatial"
                >
                  <span>{dict.about.contactCard.cta}</span>
                  <ArrowUpRightIcon size={15} />
                </a>
              </div>
            </div>

            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">Illustrative Concept Notice</span>
              <p class="zk-body-sm">{dict.footer.disclaimerNotice}</p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

export function PillarDetailView(props: { locale: Locale; dict: Dictionary; slug: string }) {
  const { locale, dict, slug } = props;
  const pillar = pillars.find((p) => p.slug === slug);
  if (!pillar) return <NotFoundView locale={locale} dict={dict} />;
  const pillarIdx = pillars.findIndex((p) => p.slug === slug) + 1;
  const deliverables = (pillar.deliverables ? pillar.deliverables[locale] : []).map((text, idx) => ({
    key: `del-${idx}`,
    text,
  }));
  const caps = pillar.capabilities[locale].map((text, idx) => ({
    key: `pc-${idx}`,
    text,
  }));

  return (
    <article class="zk-detail-page">
      <div class="zk-container">
        <div class="zk-back-wrap">
          <a
            href="#pillars"
            ref={bindSafeHref(`/${locale}#pillars`)}
            onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${locale}#pillars`)}
            class="zk-back-link"
          >
            <ArrowLeftIcon size={14} />
            <span>{dict.pillars.backToPillars}</span>
          </a>
        </div>

        <header class="zk-detail-header">
          <div class="zk-detail-meta-row">
            <div class="zk-icon-box">
              <PillarIcon name={pillar.iconName} size={20} />
            </div>
            <span class="zk-eyebrow">
              PILLAR 0{pillarIdx} · {dict.pillars.eyebrow}
            </span>
          </div>
          <h1 class="zk-detail-title">{pillar.title[locale]}</h1>
          <p class="zk-detail-lead">{pillar.summary[locale]}</p>
        </header>

        <div class="zk-detail-grid">
          <div class="zk-detail-main">
            <section class={pillar.description ? "zk-detail-block" : "zk-hidden"}>
              <h2 class="zk-detail-h2">Executive Specification</h2>
              <div class="zk-panel-box">
                <p class="zk-body-lg">{pillar.description ? pillar.description[locale] : ""}</p>
              </div>
            </section>

            <section class={pillar.framework ? "zk-detail-block" : "zk-hidden"}>
              <h2 class="zk-detail-h2">{dict.pillars.frameworkHeading}</h2>
              <div class="zk-card glass-card-spatial">
                <p class="zk-serif-callout">{pillar.framework ? pillar.framework[locale] : ""}</p>
              </div>
            </section>

            <section class={deliverables.length > 0 ? "zk-detail-block" : "zk-hidden"}>
              <h2 class="zk-detail-h2">{dict.pillars.deliverablesHeading}</h2>
              <div class="zk-check-stack">
                {deliverables.map((item) => (
                  <div key={item.key} class="zk-check-row">
                    <CheckCircleIcon size={16} />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside class="zk-detail-aside">
            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">{dict.pillars.capabilitiesHeading}</span>
              <ul class="zk-cap-list">
                {caps.map((cap) => (
                  <li key={cap.key} class="zk-cap-item">
                    <span class="zk-bullet-dot" aria-hidden="true" />
                    <span>{cap.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">Executive Advisory</span>
              <p class="zk-body-sm">
                Reach out to discuss adoption plans, architecture details, or team readiness for this pillar.
              </p>
              <div class="zk-aside-cta">
                <a
                  href="#contact"
                  ref={bindSafeHref(`/${locale}#contact`)}
                  onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${locale}#contact`)}
                  class="zk-btn zk-btn-primary zk-btn-sm glass-button-spatial"
                >
                  <span>Initiate Inquiry</span>
                  <ArrowUpRightIcon size={14} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

export function ApproachDetailView(props: { locale: Locale; dict: Dictionary; slug: string }) {
  const { locale, dict, slug } = props;
  const stage = approachStages.find((s) => s.slug === slug);
  if (!stage) return <NotFoundView locale={locale} dict={dict} />;
  const stageDeliverables = (stage.deliverables ? stage.deliverables[locale] : []).map((text, idx) => ({
    key: `sd-${idx}`,
    text,
  }));

  return (
    <article class="zk-detail-page">
      <div class="zk-container">
        <div class="zk-back-wrap">
          <a
            href="#approach"
            ref={bindSafeHref(`/${locale}#approach`)}
            onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${locale}#approach`)}
            class="zk-back-link"
          >
            <ArrowLeftIcon size={14} />
            <span>{dict.approach.backToApproach}</span>
          </a>
        </div>

        <header class="zk-detail-header">
          <div class="zk-detail-meta-row">
            <div class="zk-icon-box">
              <StageIcon step={stage.step} size={20} />
            </div>
            <span class="zk-eyebrow">
              STAGE {stage.step} · {dict.approach.eyebrow}
            </span>
          </div>
          <h1 class="zk-detail-title">{stage.title[locale]}</h1>
          <p class="zk-stage-sub-lg">{stage.subtitle[locale]}</p>
          <p class="zk-detail-lead">{stage.description[locale]}</p>
        </header>

        <div class="zk-detail-grid">
          <div class="zk-detail-main">
            <section class="zk-detail-block">
              <h2 class="zk-detail-h2">Diagnostic Parameters</h2>
              <div class="zk-grid-2">
                <div class="zk-card glass-card-spatial">
                  <span class="zk-aside-title">{dict.approach.inputs}</span>
                  <p class="zk-card-body">{stage.inputs[locale]}</p>
                </div>
                <div class="zk-card glass-card-spatial">
                  <span class="zk-aside-title">{dict.approach.outputs}</span>
                  <p class="zk-card-body">{stage.outputs[locale]}</p>
                </div>
              </div>
            </section>

            <section class="zk-detail-block">
              <h2 class="zk-detail-h2">{dict.approach.decisionGate}</h2>
              <div class="zk-panel-box">
                <p class="zk-body-lg">{stage.decisionGate[locale]}</p>
              </div>
            </section>

            <section class={stage.governanceReview ? "zk-detail-block" : "zk-hidden"}>
              <h2 class="zk-detail-h2">{dict.approach.governanceHeading}</h2>
              <div class="zk-card glass-card-spatial">
                <p class="zk-card-body">{stage.governanceReview ? stage.governanceReview[locale] : ""}</p>
              </div>
            </section>

            <section class={stageDeliverables.length > 0 ? "zk-detail-block" : "zk-hidden"}>
              <h2 class="zk-detail-h2">{dict.approach.deliverablesHeading}</h2>
              <div class="zk-check-stack">
                {stageDeliverables.map((item) => (
                  <div key={item.key} class="zk-check-row">
                    <CheckCircleIcon size={16} />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside class="zk-detail-aside">
            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">Lifecycle Position</span>
              <div class="zk-lifecycle-num">
                <span class="zk-stage-step-big">{stage.step}</span>
                <span class="zk-mono-muted">/ 04</span>
              </div>
              <p class="zk-body-sm">
                Stage {stage.step} of 4 in a straightforward delivery model designed to test assumptions early and scale safely.
              </p>
            </div>

            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">Working Together</span>
              <p class="zk-body-sm">
                Get in touch to discuss applying this four-stage approach inside your organization.
              </p>
              <div class="zk-aside-cta">
                <a
                  href="#contact"
                  ref={bindSafeHref(`/${locale}#contact`)}
                  onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${locale}#contact`)}
                  class="zk-btn zk-btn-primary zk-btn-sm glass-button-spatial"
                >
                  <span>Engage on Methodology</span>
                  <ArrowUpRightIcon size={14} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

export function WorkDetailView(props: { locale: Locale; dict: Dictionary; slug: string }) {
  const { locale, dict, slug } = props;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return <NotFoundView locale={locale} dict={dict} />;
  const outcomes = study.targetOutcomes[locale].map((text, idx) => ({
    key: `out-${idx}`,
    text,
  }));

  return (
    <article class="zk-detail-page">
      <div class="zk-container">
        <div class="zk-back-wrap">
          <a
            href="#work"
            ref={bindSafeHref(`/${locale}#work`)}
            onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${locale}#work`)}
            class="zk-back-link"
          >
            <ArrowLeftIcon size={14} />
            <span>{dict.work.backToWork}</span>
          </a>
        </div>

        <header class="zk-detail-header">
          <span class="zk-eyebrow">CONCEPT ARCHITECTURE · {dict.work.badge}</span>
          <h1 class="zk-detail-title">{study.title[locale]}</h1>
          <p class="zk-detail-lead">{study.tagline[locale]}</p>
        </header>

        <div class="zk-detail-schematic">
          <CaseSchematic type={study.diagramType} />
        </div>

        <div class="zk-detail-grid">
          <div class="zk-detail-main">
            <section class="zk-detail-block">
              <h2 class="zk-detail-h2">Executive Overview</h2>
              <p class="zk-body-lg">{study.summary[locale]}</p>
            </section>

            <section class="zk-detail-block">
              <h2 class="zk-detail-h2">{dict.work.challenge}</h2>
              <div class="zk-panel-box">
                <p class="zk-body-lg">{study.challenge[locale]}</p>
              </div>
            </section>

            <section class="zk-detail-block">
              <h2 class="zk-detail-h2">{dict.work.approach}</h2>
              <p class="zk-body-muted">{study.approach[locale]}</p>
            </section>

            <section class="zk-detail-block">
              <h2 class="zk-detail-h2">{dict.work.architecture}</h2>
              <p class="zk-body-muted">{study.architecture[locale]}</p>
            </section>

            <section class="zk-detail-block">
              <h2 class="zk-detail-h2">{dict.work.targetOutcomes}</h2>
              <div class="zk-check-stack">
                {outcomes.map((outcome) => (
                  <div key={outcome.key} class="zk-check-row">
                    <CheckCircleIcon size={16} />
                    <span>{outcome.text}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside class="zk-detail-aside">
            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">Core Domains &amp; Capabilities</span>
              <p class="zk-mono-muted">{study.capabilities[locale].join("  ·  ")}</p>
            </div>
            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">{dict.work.badge}</span>
              <p class="zk-body-sm">{dict.work.disclaimer}</p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

export function InsightDetailView(props: { locale: Locale; dict: Dictionary; slug: string }) {
  const { locale, dict, slug } = props;
  const article = insights.find((a) => a.slug === slug);
  if (!article) return <NotFoundView locale={locale} dict={dict} />;
  const paragraphs = article.paragraphs[locale].map((text, idx) => ({
    key: `ip-${idx}`,
    text,
  }));
  const takeaways = article.keyTakeaways[locale].map((text, idx) => ({
    key: `kt-${idx}`,
    text,
  }));

  return (
    <article class="zk-detail-page">
      <div class="zk-container">
        <div class="zk-back-wrap">
          <a
            href="#insights"
            ref={bindSafeHref(`/${locale}#insights`)}
            onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${locale}#insights`)}
            class="zk-back-link"
          >
            <ArrowLeftIcon size={14} />
            <span>{dict.insights.backToInsights}</span>
          </a>
        </div>

        <header class="zk-detail-header">
          <div class="zk-detail-meta-row">
            <span class="zk-badge glass-badge-spatial">{dict.insights.badge}</span>
            <span class="zk-meta-chip">
              <ClockIcon size={14} />
              <span>{article.readTime[locale]}</span>
            </span>
            <span class="zk-meta-chip">
              <CalendarIcon size={14} />
              <time data-datetime={article.date}>{article.date}</time>
            </span>
          </div>
          <h1 class="zk-detail-title">{article.title[locale]}</h1>
          <p class="zk-detail-lead">{article.excerpt[locale]}</p>
        </header>

        <div class="zk-detail-grid">
          <div class="zk-detail-main">
            <div class="zk-draft-notice">{dict.insights.draftNotice}</div>
            {paragraphs.map((para) => (
              <p key={para.key} class="zk-body-lg">
                {para.text}
              </p>
            ))}

            <div class="zk-card glass-card-spatial">
              <h2 class="zk-detail-h2">{dict.insights.keyTakeaways}</h2>
              <div class="zk-check-stack">
                {takeaways.map((takeaway) => (
                  <div key={takeaway.key} class="zk-check-row">
                    <CheckCircleIcon size={16} />
                    <span>{takeaway.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside class="zk-detail-aside">
            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">Topics &amp; Themes</span>
              <p class="zk-mono-muted">{article.topics[locale].join("  ·  ")}</p>
            </div>
            <div class="zk-card glass-card-spatial">
              <span class="zk-aside-title">Peer Review Notice</span>
              <p class="zk-body-sm">{dict.insights.draftNotice}</p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

export function NotFoundView(props: { locale: Locale; dict: Dictionary }) {
  return (
    <section class="zk-not-found">
      <div class="zk-container">
        <span class="zk-eyebrow">404</span>
        <h1 class="zk-detail-title">{props.dict.notFound.title}</h1>
        <p class="zk-detail-lead">{props.dict.notFound.description}</p>
        <a
          href="/"
          ref={bindSafeHref(`/${props.locale}`)}
          onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${props.locale}`)}
          class="zk-btn zk-btn-primary zk-btn-md glass-button-spatial"
        >
          <span>{props.dict.notFound.backHome}</span>
          <ArrowUpRightIcon size={15} />
        </a>
      </div>
    </section>
  );
}
