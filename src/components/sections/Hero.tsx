import type { Locale } from "../../types/content";
import type { Dictionary } from "../../i18n/dictionaries";
import { siteConfig } from "../../content/site";
import { bindSafeHref, handleClientLinkClick } from "../../lib/router";
import { DotAiMatrix } from "../ui/DotAiMatrix";
import { ArrowDownIcon, ArrowUpRightIcon, MessageSquareIcon } from "../ui/Icons";

export interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

export function Hero(props: HeroProps) {
  return (
    <section class="zk-hero" aria-labelledby="hero-title">
      <div class="zk-container">
        <div class="zk-hero-grid">
          <div class="zk-hero-copy">
            <h1 id="hero-title" class="zk-hero-title">
              {props.dict.hero.title}
            </h1>
            <p class="zk-hero-body">{props.dict.hero.body}</p>

            <div class="zk-hero-actions">
              <a
                href="#work"
                ref={bindSafeHref(`/${props.locale}#work`)}
                onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${props.locale}#work`)}
                class="zk-btn zk-btn-secondary zk-btn-lg glass-button-spatial"
              >
                <span>{props.dict.hero.ctaPrimary}</span>
                <ArrowUpRightIcon size={16} />
              </a>
              <a
                href="#contact"
                ref={bindSafeHref(`/${props.locale}#contact`)}
                onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${props.locale}#contact`)}
                class="zk-link-cta"
              >
                <span>{props.dict.hero.ctaSecondary}</span>
                <MessageSquareIcon size={16} />
              </a>
            </div>
          </div>

          <div class="zk-hero-visual">
            <DotAiMatrix />
          </div>
        </div>

        <div class="zk-hero-meta-bar">
          <div class="zk-scroll-prompt">
            <span class="zk-bounce">
              <ArrowDownIcon size={14} />
            </span>
            <span>{props.dict.hero.scrollPrompt}</span>
          </div>
          <span class="zk-presence-label">{siteConfig.company.presence}</span>
        </div>
      </div>
    </section>
  );
}
