import type { Locale } from "../../types/content";
import type { Dictionary } from "../../i18n/dictionaries";
import { siteConfig } from "../../content/site";
import { bindSafeHref, handleClientLinkClick } from "../../lib/router";
import { ArrowUpIcon, HeartIcon } from "../ui/Icons";

export interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer(props: FooterProps) {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navLinks = [
    { href: `/${props.locale}#work`, label: props.dict.nav.work },
    { href: `/${props.locale}#pillars`, label: props.dict.nav.pillars },
    { href: `/${props.locale}#approach`, label: props.dict.nav.approach },
    { href: `/${props.locale}#insights`, label: props.dict.nav.insights },
    { href: `/${props.locale}#about`, label: props.dict.nav.about },
    { href: `/${props.locale}#contact`, label: props.dict.nav.contact },
  ];

  const year = new Date().getFullYear();

  return (
    <footer class="zk-footer">
      <div class="zk-container">
        <div class="zk-footer-grid">
          <div class="zk-footer-identity">
            <span class="zk-footer-name">{siteConfig.name}</span>
            <span class="zk-footer-role">
              {siteConfig.role[props.locale]} · {siteConfig.company.name}
            </span>
            <span class="zk-footer-presence">{siteConfig.company.presence}</span>
            <p class="zk-footer-mission">{siteConfig.heroMission[props.locale]}</p>
          </div>

          <div class="zk-footer-nav-col">
            <span class="zk-footer-nav-title">
              {props.dict.nav.work} &amp; {props.dict.nav.about}
            </span>
            <ul class="zk-footer-nav-list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href="/"
                    ref={bindSafeHref(link.href)}
                    onClick={(e: MouseEvent) => handleClientLinkClick(e, link.href)}
                    class="zk-footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div class="zk-footer-actions">
            <button
              type="button"
              onClick={scrollToTop}
              class="zk-top-btn"
              aria-label={props.dict.footer.backToTop}
            >
              <span>{props.dict.footer.backToTop}</span>
              <ArrowUpIcon size={14} />
            </button>
          </div>
        </div>

        <div class="zk-footer-bottom">
          <p>
            © {year} {siteConfig.name}, CIO. All rights reserved to desertwhales.tech.
          </p>
          <p class="zk-footer-credit">
            <span>Swiss Monochrome — Built with</span>
            <a
              href="https://zaakiy-js-home.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              class="zk-credit-link"
            >
              ZaakiyJS
            </a>
            <span>· Designed with</span>
            <span class="zk-heart-pulse" aria-label="love">
              <HeartIcon size={13} />
            </span>
            <span>by</span>
            <a
              href="https://sanukhan.dev"
              target="_blank"
              rel="noopener noreferrer"
              class="zk-credit-link"
            >
              SanuKhan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
