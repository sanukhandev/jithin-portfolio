import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import type { Locale } from "../../types/content";
import { LOCALES, LOCALE_LABELS } from "../../i18n/config";
import { currentPathSignal, navigateTo } from "../../lib/router";
import { GlobeIcon } from "../ui/Icons";

export interface LanguageSwitcherProps {
  currentLocale: Locale;
  selectLabel: string;
}

export function LanguageSwitcher(props: LanguageSwitcherProps) {
  const isOpen = signal<boolean>(false);
  const menuId = "zk-lang-menu";

  onMount(() => {
    if (typeof document === "undefined") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen.value) {
        isOpen.value = false;
      }
    };
    const onDocClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (isOpen.value && target && !target.closest("[data-lang-switcher]")) {
        isOpen.value = false;
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onDocClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onDocClick);
    };
  });

  const handleSelect = (targetLocale: Locale) => {
    isOpen.value = false;
    if (targetLocale === props.currentLocale) return;

    try {
      document.cookie = `ZAAKIY_LOCALE=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
      document.cookie = `NEXT_LOCALE=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // ignore in non-browser environments
    }

    const segments = currentPathSignal.value.split("/").filter(Boolean);
    if (segments.length > 0 && LOCALES.includes(segments[0] as Locale)) {
      segments[0] = targetLocale;
    } else {
      segments.unshift(targetLocale);
    }
    navigateTo(`/${segments.join("/")}`);
  };

  return (
    <div class="zk-lang-wrap" data-lang-switcher="true">
      <button
        type="button"
        onClick={() => {
          isOpen.value = !isOpen.value;
        }}
        aria-expanded={isOpen.value ? "true" : "false"}
        aria-haspopup="menu"
        aria-controls={menuId}
        aria-label={`${props.selectLabel}: ${LOCALE_LABELS[props.currentLocale]}`}
        class="zk-lang-btn"
      >
        <GlobeIcon size={14} class="zk-lang-globe" />
        <span>{props.currentLocale.toUpperCase()}</span>
      </button>

      <div
        id={menuId}
        role="menu"
        aria-orientation="vertical"
        class={isOpen.value ? "zk-lang-menu zk-lang-menu-open" : "zk-lang-menu"}
      >
        {LOCALES.map((loc) => (
          <button
            key={loc}
            type="button"
            role="menuitem"
            onClick={() => handleSelect(loc)}
            class={
              loc === props.currentLocale
                ? "zk-lang-item zk-lang-item-active"
                : "zk-lang-item"
            }
          >
            <span>{LOCALE_LABELS[loc]}</span>
            <span class="zk-lang-code">{loc.toUpperCase()}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
