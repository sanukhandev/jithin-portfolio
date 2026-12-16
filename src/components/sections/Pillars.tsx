import type { Locale } from "../../types/content";
import type { Dictionary } from "../../i18n/dictionaries";
import { pillars } from "../../content/pillars";
import { bindSafeHref, handleClientLinkClick } from "../../lib/router";
import { ArrowUpRightIcon, PillarIcon } from "../ui/Icons";

export interface PillarsProps {
  locale: Locale;
  dict: Dictionary;
}

export function Pillars(props: PillarsProps) {
  const items = pillars.map((pillar, idx) => ({
    id: pillar.id,
    slug: pillar.slug,
    iconName: pillar.iconName,
    indexLabel: `0${idx + 1}`,
    title: pillar.title[props.locale],
    summary: pillar.summary[props.locale],
    href: `/${props.locale}/pillars/${pillar.slug}`,
    caps: pillar.capabilities[props.locale].map((text, cIdx) => ({
      key: `${pillar.id}-c-${cIdx}`,
      text,
    })),
  }));

  return (
    <section id="pillars" class="zk-section zk-section-surface zk-section-cv">
      <div class="zk-container">
        <div class="zk-section-header" data-reveal="true">
          <span class="zk-eyebrow">{props.dict.pillars.eyebrow}</span>
          <h2 class="zk-section-title">{props.dict.pillars.heading}</h2>
          <p class="zk-section-sub">{props.dict.pillars.subheading}</p>
        </div>

        <div class="zk-grid-2">
          {items.map((item) => (
            <div key={item.id} class="zk-card glass-card-spatial" data-reveal="true">
              <div class="zk-card-top">
                <div class="zk-icon-box">
                  <PillarIcon getName={() => item.iconName} size={22} />
                </div>
                <h3 class="zk-card-title">{item.title}</h3>
                <span class="zk-card-index">{item.indexLabel}</span>
              </div>

              <p class="zk-card-body">{item.summary}</p>

              <div class="zk-card-divider">
                <span class="zk-cap-heading">{props.dict.nav.pillars}</span>
                <ul class="zk-cap-list">
                  {item.caps.map((cap) => (
                    <li key={cap.key} class="zk-cap-item">
                      <span class="zk-bullet-dot" aria-hidden="true" />
                      <span>{cap.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div class="zk-card-footer">
                <a
                  href="/"
                  ref={bindSafeHref(item.href)}
                  onClick={(e: MouseEvent) => handleClientLinkClick(e, item.href)}
                  class="zk-inline-link"
                >
                  <span>{props.dict.pillars.readMore}</span>
                  <ArrowUpRightIcon size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
