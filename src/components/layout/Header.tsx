import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import type { Locale } from "../../types/content";
import type { Dictionary } from "../../i18n/dictionaries";
import { siteConfig } from "../../content/site";
import { bindSafeHref, handleClientLinkClick } from "../../lib/router";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CloseIcon, MenuIcon } from "../ui/Icons";

export interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header(props: HeaderProps) {
  const mobileMenuOpen = signal<boolean>(false);
  const scrolled = signal<boolean>(false);

  onMount(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      scrolled.value = window.scrollY > 20;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenuOpen.value) {
        mobileMenuOpen.value = false;
        document.body.style.overflow = "";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  });

  const toggleMobile = () => {
    const next = !mobileMenuOpen.value;
    mobileMenuOpen.value = next;
    if (typeof document !== "undefined") {
      document.body.style.overflow = next ? "hidden" : "";
    }
  };

  const closeMobile = () => {
    mobileMenuOpen.value = false;
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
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

  return (
    <header class={scrolled.value ? "zk-header zk-header-scrolled" : "zk-header"}>
      <div class="zk-container">
        <div class="zk-header-inner">
          <a
            href="/"
            ref={bindSafeHref(`/${props.locale}`)}
            onClick={(e: MouseEvent) => handleClientLinkClick(e, `/${props.locale}`)}
            class="zk-brand"
          >
            <span class="zk-brand-wordmark">{siteConfig.name}</span>
          </a>

          <nav aria-label="Main Navigation" class="zk-nav-desktop">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href="/"
                ref={bindSafeHref(link.href)}
                onClick={(e: MouseEvent) => handleClientLinkClick(e, link.href)}
                class="zk-nav-link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div class="zk-header-controls">
            <LanguageSwitcher
              currentLocale={props.locale}
              selectLabel={props.dict.nav.language}
            />
            <ThemeToggle
              lightLabel={props.dict.nav.themeLight}
              darkLabel={props.dict.nav.themeDark}
            />
            <button
              type="button"
              onClick={toggleMobile}
              aria-expanded={mobileMenuOpen.value ? "true" : "false"}
              aria-label={mobileMenuOpen.value ? props.dict.nav.close : props.dict.nav.menu}
              class="zk-icon-btn zk-mobile-only"
            >
              <span class={mobileMenuOpen.value ? "zk-inline-flex" : "zk-hidden"}>
                <CloseIcon size={18} />
              </span>
              <span class={mobileMenuOpen.value ? "zk-hidden" : "zk-inline-flex"}>
                <MenuIcon size={18} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        class={mobileMenuOpen.value ? "zk-mobile-drawer zk-mobile-drawer-open" : "zk-mobile-drawer"}
      >
        <nav class="zk-mobile-nav">
          {navLinks.map((link) => (
            <a
              key={`m-${link.href}`}
              href="/"
              ref={bindSafeHref(link.href)}
              onClick={(e: MouseEvent) => {
                closeMobile();
                handleClientLinkClick(e, link.href);
              }}
              class="zk-mobile-nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div class="zk-mobile-footer">
          <span>{siteConfig.name}</span>
          <span>{siteConfig.role[props.locale]}</span>
        </div>
      </div>
    </header>
  );
}
