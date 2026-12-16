import { onMount } from "@zaakiyjs/core";
import { animateElement, observeViewport } from "@zaakiyjs/motion";

const MOTION_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";
const ENTER_DURATION_MS = 260;

/**
 * Owner-scoped viewport reveals powered by @zaakiyjs/motion.
 * Uses IntersectionObserver + WAAPI with reducedMotion: "respect".
 * Content remains visible if JS is disabled or reduced motion is active.
 */
export function registerViewportReveals(rootSelector = "[data-reveal]"): void {
  onMount(() => {
    if (typeof document === "undefined") return;
    const prefersReduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const elements = document.querySelectorAll<HTMLElement>(rootSelector);
    const disposers: Array<() => void> = [];

    elements.forEach((el, index) => {
      const delayMs = Math.min(index % 4, 3) * 50;
      const handle = observeViewport(el, {
        once: true,
        threshold: 0.06,
        rootMargin: "0px 0px -24px 0px",
        onEnter: () => {
          animateElement(el, {
            keyframes: [
              { opacity: 0.35, transform: "translateY(12px)" },
              { opacity: 1, transform: "translateY(0px)" },
            ],
            duration: ENTER_DURATION_MS,
            delay: delayMs,
            easing: MOTION_EASING,
            fill: "both",
            reducedMotion: "respect",
          });
        },
      });
      disposers.push(() => handle.dispose());
    });

    return () => {
      for (const dispose of disposers) dispose();
    };
  });
}
