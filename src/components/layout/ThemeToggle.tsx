import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import { MoonIcon, SunIcon } from "../ui/Icons";

export interface ThemeToggleProps {
  lightLabel: string;
  darkLabel: string;
}

export function ThemeToggle(props: ThemeToggleProps) {
  const theme = signal<"light" | "dark">("light");

  onMount(() => {
    if (typeof document === "undefined") return;
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark" || current === "light") {
      theme.value = current;
      return;
    }
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "dark" || stored === "light") {
        theme.value = stored;
        document.documentElement.setAttribute("data-theme", stored);
        return;
      }
    } catch {
      // ignore storage errors
    }
    const prefersDark =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = prefersDark ? "dark" : "light";
    theme.value = initial;
    document.documentElement.setAttribute("data-theme", initial);
  });

  const toggleTheme = () => {
    const next = theme.value === "light" ? "dark" : "light";
    theme.value = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", next);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme.value === "light" ? props.darkLabel : props.lightLabel}
      title={theme.value === "light" ? props.darkLabel : props.lightLabel}
      class="zk-icon-btn"
    >
      <span class={theme.value === "light" ? "zk-inline-flex" : "zk-hidden"}>
        <MoonIcon size={16} />
      </span>
      <span class={theme.value === "dark" ? "zk-inline-flex" : "zk-hidden"}>
        <SunIcon size={16} />
      </span>
    </button>
  );
}
