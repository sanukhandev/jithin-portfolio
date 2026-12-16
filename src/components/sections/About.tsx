import type { Locale } from "../../types/content";
import type { Dictionary } from "../../i18n/dictionaries";
import { bindSafeHref, handleClientLinkClick } from "../../lib/router";
import { ArrowUpRightIcon } from "../ui/Icons";

export interface AboutProps {
  locale: Locale;
  dict: Dictionary;
}

export function About(props: AboutProps) {
  const principles = props.dict.about.principles.map((p, idx) => ({
    key: `pr-${idx}`,
    num: `0${idx + 1}`,
    title: p.title,
    description: p.description,
  }));

  return (
    <section id="about" class="zk-section zk-section-surface zk-section-cv">
      <div class="zk-container">
        <div class="zk-section-header" data-reveal="true">
          <span class="zk-eyebrow">{props.dict.about.eyebrow}</span>
          <h2 class="zk-section-title">{props.dict.about.heading}</h2>
        </div>

        <div class="zk-about-grid">
          <div class="zk-about-main" data-reveal="true">
            <p class="zk-about-lead">{props.dict.about.lead}</p>
            <p class="zk-about-para">{props.dict.about.p1}</p>
            <p class="zk-about-para">{props.dict.about.p2}</p>

            <div class="zk-about-cta-wrap">
              <a
                href="/"
                ref={bindSafeHref(`/${props.locale}/about`)}
                onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${props.locale}/about`)}
                class="zk-btn zk-btn-secondary zk-btn-md glass-button-spatial"
              >
                <span>{props.dict.about.readMore}</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </div>

            <div class="zk-card glass-card-spatial zk-advisory-card">
              <h3 class="zk-card-title">{props.dict.about.contactCard.heading}</h3>
              <p class="zk-card-body">{props.dict.about.contactCard.description}</p>
              <div class="zk-advisory-footer">
                <span class="zk-mono-muted">
                  {props.dict.about.contactCard.tags.join("  ·  ")}
                </span>
                <a
                  href="#contact"
                  ref={bindSafeHref(`/${props.locale}#contact`)}
                  onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${props.locale}#contact`)}
                  class="zk-btn zk-btn-primary zk-btn-md glass-button-spatial"
                >
                  <span>{props.dict.about.contactCard.cta}</span>
                  <ArrowUpRightIcon size={15} />
                </a>
              </div>
            </div>
          </div>

          <div class="zk-about-side" data-reveal="true">
            <div class="zk-card glass-card-spatial">
              <span class="zk-eyebrow">{props.dict.about.principlesHeading}</span>
              <div class="zk-principles-list">
                {principles.map((item) => (
                  <div key={item.key} class="zk-principle-item">
                    <div class="zk-principle-head">
                      <span class="zk-mono-muted">{item.num}</span>
                      <h4 class="zk-principle-title">{item.title}</h4>
                    </div>
                    <p class="zk-principle-desc">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
