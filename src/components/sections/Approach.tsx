import type { Locale } from "../../types/content";
import type { Dictionary } from "../../i18n/dictionaries";
import { approachStages } from "../../content/approach";
import { bindSafeHref, handleClientLinkClick } from "../../lib/router";
import { ArrowUpRightIcon, StageIcon } from "../ui/Icons";

export interface ApproachProps {
  locale: Locale;
  dict: Dictionary;
}

export function Approach(props: ApproachProps) {
  const items = approachStages.map((stage, idx) => {
    const isWide = idx === 0 || idx === 3;
    return {
      step: stage.step,
      isWide,
      isOffsetDown: idx === 1,
      isOffsetUp: idx === 2,
      isOffsetSmall: idx === 3,
      title: stage.title[props.locale],
      subtitle: stage.subtitle[props.locale],
      description: stage.description[props.locale],
      inputs: stage.inputs[props.locale],
      outputs: stage.outputs[props.locale],
      decisionGate: stage.decisionGate[props.locale],
      href: `/${props.locale}/approach/${stage.slug}`,
    };
  });

  return (
    <section id="approach" class="zk-section zk-section-surface zk-section-cv">
      <div class="zk-container">
        <div class="zk-section-header" data-reveal="true">
          <span class="zk-eyebrow">{props.dict.approach.eyebrow}</span>
          <h2 class="zk-section-title">{props.dict.approach.heading}</h2>
          <p class="zk-section-sub">{props.dict.approach.subheading}</p>
        </div>

        <div class="zk-bento-grid">
          {items.map((item) => (
            <div
              key={item.step}
              class={
                item.isOffsetDown
                  ? "zk-bento-narrow zk-bento-offset-down"
                  : item.isOffsetUp
                    ? "zk-bento-narrow zk-bento-offset-up"
                    : item.isOffsetSmall
                      ? "zk-bento-wide zk-bento-offset-sm"
                      : "zk-bento-wide"
              }
              data-reveal="true"
            >
              <div class="zk-card glass-card-spatial">
                <div class="zk-card-top">
                  <div class="zk-icon-box">
                    <StageIcon getStep={() => item.step} size={22} />
                  </div>
                  <div class="zk-stage-head">
                    <h3 class="zk-card-title">{item.title}</h3>
                    <p class="zk-stage-sub">{item.subtitle}</p>
                  </div>
                  <span class="zk-stage-step">{item.step}</span>
                </div>

                <p class="zk-card-body">{item.description}</p>

                <div class={item.isWide ? "zk-io-grid" : "zk-io-stack"}>
                  <div>
                    <span class="zk-io-label">{props.dict.approach.inputs}:</span>
                    <span class="zk-io-text">{item.inputs}</span>
                  </div>
                  <div>
                    <span class="zk-io-label">{props.dict.approach.outputs}:</span>
                    <span class="zk-io-text">{item.outputs}</span>
                  </div>
                </div>

                <div class="zk-decision-gate">
                  <span class="zk-mono-strong">{props.dict.approach.decisionGate} // </span>
                  <strong class="zk-gate-text">{item.decisionGate}</strong>
                </div>

                <div class="zk-card-footer">
                  <a
                    href="/"
                    ref={bindSafeHref(item.href)}
                    onClick={(e: MouseEvent) => handleClientLinkClick(e, item.href)}
                    class="zk-inline-link"
                  >
                    <span>{props.dict.approach.readMore}</span>
                    <ArrowUpRightIcon size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
