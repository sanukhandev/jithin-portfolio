import type { Locale } from "../../types/content";
import type { Dictionary } from "../../i18n/dictionaries";
import { insights } from "../../content/insights";
import { bindSafeHref, handleClientLinkClick } from "../../lib/router";
import { ArrowUpRightIcon } from "../ui/Icons";

export interface InsightsProps {
  locale: Locale;
  dict: Dictionary;
}

export function Insights(props: InsightsProps) {
  return (
    <section id="insights" class="zk-section zk-section-raised zk-section-cv">
      <div class="zk-container">
        <div class="zk-section-header" data-reveal="true">
          <span class="zk-eyebrow">{props.dict.insights.eyebrow}</span>
          <h2 class="zk-section-title">{props.dict.insights.heading}</h2>
          <p class="zk-section-sub">{props.dict.insights.subheading}</p>
        </div>

        <div class="zk-grid-3">
          {insights.map((article) => (
            <article key={article.id} class="zk-card glass-card-spatial" data-reveal="true">
              <div class="zk-insight-meta">
                <span class="zk-badge glass-badge-spatial">
                  <span class="zk-badge-dot" aria-hidden="true" />
                  <span>{props.dict.insights.badge}</span>
                </span>
                <span class="zk-mono-muted">{article.readTime[props.locale]}</span>
              </div>

              <h3 class="zk-insight-title">
                <a
                  href="/"
                  ref={bindSafeHref(`/${props.locale}/insights/${article.slug}`)}
                  onClick={(e: MouseEvent) =>
                    handleClientLinkClick(e, `/${props.locale}/insights/${article.slug}`)
                  }
                  class="zk-title-link"
                >
                  {article.title[props.locale]}
                </a>
              </h3>

              <p class="zk-card-body">{article.excerpt[props.locale]}</p>

              <div class="zk-insight-footer">
                <span class="zk-insight-topics">
                  {article.topics[props.locale].slice(0, 2).join(" · ")}
                </span>
                <a
                  href="/"
                  ref={bindSafeHref(`/${props.locale}/insights/${article.slug}`)}
                  onClick={(e: MouseEvent) =>
                    handleClientLinkClick(e, `/${props.locale}/insights/${article.slug}`)
                  }
                  class="zk-inline-link"
                  aria-label={`${props.dict.insights.readArticle}: ${article.title[props.locale]}`}
                >
                  <span>{props.dict.insights.readArticle}</span>
                  <ArrowUpRightIcon size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
