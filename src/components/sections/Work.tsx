import type { Locale } from "../../types/content";
import type { Dictionary } from "../../i18n/dictionaries";
import { caseStudies } from "../../content/work";
import { bindSafeHref, handleClientLinkClick } from "../../lib/router";
import { ArrowUpRightIcon } from "../ui/Icons";
import { CaseSchematic } from "../ui/Schematics";

export interface WorkProps {
  locale: Locale;
  dict: Dictionary;
}

export function Work(props: WorkProps) {
  const items = caseStudies.map((study, idx) => ({
    id: study.id,
    caseLabel: `CASE 0${idx + 1}`,
    isReversed: idx % 2 === 1,
    diagramType: study.diagramType,
    titleId: `case-title-${study.id}`,
    title: study.title[props.locale],
    tagline: study.tagline[props.locale],
    summary: study.summary[props.locale],
    capabilitiesText: study.capabilities[props.locale].join("  ·  "),
    href: `/${props.locale}/work/${study.slug}`,
  }));

  return (
    <section id="work" class="zk-section zk-section-raised zk-section-cv">
      <div class="zk-container">
        <div class="zk-section-header" data-reveal="true">
          <span class="zk-eyebrow">{props.dict.work.eyebrow}</span>
          <h2 class="zk-section-title">{props.dict.work.heading}</h2>
          <p class="zk-section-sub">{props.dict.work.subheading}</p>
        </div>

        <div class="zk-stack-lg">
          {items.map((item) => (
            <article
              key={item.id}
              class="zk-case-card glass-card-spatial"
              aria-labelledby={item.titleId}
              data-reveal="true"
            >
              <div class={item.isReversed ? "zk-case-grid zk-case-reversed" : "zk-case-grid"}>
                <div class="zk-case-visual">
                  <CaseSchematic getType={() => item.diagramType} />
                </div>

                <div class="zk-case-content">
                  <span class="zk-mono-label">{item.caseLabel}</span>
                  <h3 id={item.titleId} class="zk-case-title">
                    <a
                      href="/"
                      ref={bindSafeHref(item.href)}
                      onClick={(e: MouseEvent) => handleClientLinkClick(e, item.href)}
                      class="zk-title-link"
                    >
                      {item.title}
                    </a>
                  </h3>
                  <p class="zk-case-tagline">{item.tagline}</p>
                  <p class="zk-case-summary">{item.summary}</p>
                  <div class="zk-case-caps">{item.capabilitiesText}</div>
                  <a
                    href="/"
                    ref={bindSafeHref(item.href)}
                    onClick={(e: MouseEvent) => handleClientLinkClick(e, item.href)}
                    class="zk-btn zk-btn-primary zk-btn-md glass-button-spatial"
                  >
                    <span>{props.dict.work.viewDetails}</span>
                    <ArrowUpRightIcon size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
