import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";

const GREETINGS = [
  { word: "Hello!", script: "Latin" },
  { word: "Ciao!", script: "Latin" },
  { word: "مرحباً!", script: "Arabic" },
  { word: "Bonjour!", script: "Latin" },
  { word: "Hola!", script: "Latin" },
  { word: "Hallo!", script: "Latin" },
] as const;

const GLITCH_GLYPHS = ["█", "▓", "▒", "░", "■", "▪", "0", "1"] as const;

const CURLY_PATHS = [
  { key: "r-0", d: "M 65 75 C 95 40, 115 130, 145 95 C 175 60, 205 185, 235 135 C 265 95, 290 160, 315 160" },
  { key: "r-1", d: "M 65 160 C 100 120, 115 200, 145 160 C 175 120, 205 200, 235 160 C 265 120, 290 160, 315 160" },
  { key: "r-2", d: "M 65 245 C 95 280, 115 190, 145 225 C 175 260, 205 135, 235 185 C 265 225, 290 160, 315 160" },
  { key: "r-3", d: "M 65 75 C 110 110, 125 210, 145 175 C 165 140, 200 230, 235 175 C 260 130, 290 160, 315 160" },
  { key: "r-4", d: "M 65 245 C 110 210, 125 110, 145 145 C 165 180, 200 90, 235 145 C 260 190, 290 160, 315 160" },
];

export function DotAiMatrix() {
  const displayText = signal<string>("Hello!");
  const isArabic = signal<boolean>(false);

  onMount(() => {
    if (typeof window === "undefined") return;
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let active = true;
    let greetingIdx = 0;
    const timers: number[] = [];

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, ms);
        timers.push(id);
      });

    const loop = async () => {
      while (active) {
        const entry = GREETINGS[greetingIdx % GREETINGS.length]!;
        isArabic.value = entry.script === "Arabic";
        const target = entry.word;

        displayText.value = target
          .split("")
          .map(() => GLITCH_GLYPHS[Math.floor(Math.random() * GLITCH_GLYPHS.length)])
          .join("");

        await sleep(950);
        if (!active) return;

        for (let i = 0; i <= target.length; i++) {
          if (!active) return;
          displayText.value = target
            .split("")
            .map((ch, idx) =>
              idx < i ? ch : GLITCH_GLYPHS[Math.floor(Math.random() * GLITCH_GLYPHS.length)]
            )
            .join("");
          await sleep(80);
        }

        displayText.value = target;
        await sleep(2200);
        if (!active) return;
        greetingIdx = (greetingIdx + 1) % GREETINGS.length;
      }
    };

    void loop();

    return () => {
      active = false;
      for (const id of timers) window.clearTimeout(id);
    };
  });

  return (
    <div class="zk-dot-matrix zk-grid-dots-bg" aria-hidden="true">
      <svg viewBox="0 25 680 270" fill="none" xmlns="http://www.w3.org/2000/svg" class="zk-svg-full">
        {/* Document Sources */}
        <g transform="translate(28, 57)">
          <rect x="0" y="0" width="36" height="36" class="zk-svg-node" stroke-width="1.2" />
          <path d="M12 11h8l4 4v10H12z" class="zk-svg-stroke-ink" stroke-width="1.4" fill="none" />
          <circle cx="36" cy="18" r="3.5" class="zk-svg-fill-ink zk-pulse-dot" />
        </g>
        <g transform="translate(28, 142)">
          <rect x="0" y="0" width="36" height="36" class="zk-svg-node" stroke-width="1.2" />
          <path d="M14 14l-3 4 3 4M22 14l3 4-3 4" class="zk-svg-stroke-ink" stroke-width="1.4" fill="none" />
          <circle cx="36" cy="18" r="3.5" class="zk-svg-fill-ink zk-pulse-dot" />
        </g>
        <g transform="translate(28, 227)">
          <rect x="0" y="0" width="36" height="36" class="zk-svg-node" stroke-width="1.2" />
          <rect x="11" y="11" width="14" height="14" class="zk-svg-stroke-ink" stroke-width="1.4" fill="none" />
          <circle cx="36" cy="18" r="3.5" class="zk-svg-fill-ink zk-pulse-dot" />
        </g>

        {/* Curly Guide Rails & Pure CSS Animated Signals */}
        {CURLY_PATHS.map((ribbon) => (
          <g key={ribbon.key}>
            <path d={ribbon.d} class="zk-svg-rail" stroke-width="0.85" stroke-dasharray="2 3" />
            <path
              d={ribbon.d}
              fill="none"
              class="zk-svg-stroke-ink zk-stream-flow"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-dasharray="50 340"
            />
          </g>
        ))}

        {/* Vertical Filters (5 notches + scanning beams) */}
        <path d="M 145 40 L 145 280" class="zk-svg-filter-line" stroke-width="1.5" stroke-dasharray="6 4" />
        <path d="M 145 40 L 145 95" class="zk-svg-stroke-ink zk-filter-scan-1" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="145" cy="75" r="2.5" class="zk-svg-node" stroke-width="1.2" />
        <circle cx="145" cy="120" r="2.5" class="zk-svg-node" stroke-width="1.2" />
        <circle cx="145" cy="160" r="2.5" class="zk-svg-node" stroke-width="1.2" />
        <circle cx="145" cy="200" r="2.5" class="zk-svg-node" stroke-width="1.2" />
        <circle cx="145" cy="245" r="2.5" class="zk-svg-node" stroke-width="1.2" />

        <path d="M 235 55 L 235 265" class="zk-svg-filter-line" stroke-width="1.5" stroke-dasharray="4 4" />
        <path d="M 235 55 L 235 110" class="zk-svg-stroke-ink zk-filter-scan-2" stroke-width="2" stroke-linecap="round" />
        <circle cx="235" cy="95" r="2.5" class="zk-svg-node" stroke-width="1.2" />
        <circle cx="235" cy="135" r="2.5" class="zk-svg-node" stroke-width="1.2" />
        <circle cx="235" cy="160" r="2.5" class="zk-svg-node" stroke-width="1.2" />
        <circle cx="235" cy="185" r="2.5" class="zk-svg-node" stroke-width="1.2" />
        <circle cx="235" cy="225" r="2.5" class="zk-svg-node" stroke-width="1.2" />

        {/* Convergence Core Node */}
        <circle cx="315" cy="160" r="20" class="zk-svg-rail" stroke-width="1" stroke-dasharray="3 3" />
        <circle cx="315" cy="160" r="13" class="zk-svg-node" stroke-width="1.2" />
        <circle cx="315" cy="160" r="10" class="zk-svg-ping-ring" stroke-width="1" fill="none" />
        <circle cx="315" cy="160" r="6.5" class="zk-svg-fill-ink zk-pulse-dot" />
        <circle cx="315" cy="160" r="2" class="zk-svg-fill-surface" />

        {/* Output Beam + Impact Wave */}
        <path d="M 335 160 C 360 145, 370 167, 395 164" class="zk-svg-rail" stroke-width="1.2" stroke-dasharray="3 3" />
        <path
          d="M 335 160 C 360 145, 370 167, 395 164"
          fill="none"
          class="zk-svg-stroke-ink zk-beam-flow"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-dasharray="25 60"
        />
        <circle cx="395" cy="164" r="8" class="zk-svg-ping-ring" stroke-width="1.2" fill="none" />

        {/* Multilingual Greeting Target */}
        <path d="M 405 188 L 625 188" class="zk-svg-rail" stroke-width="1" stroke-dasharray="4 4" />
        <text
          x="405"
          y="172"
          class={isArabic.value ? "zk-greeting-text zk-greeting-ar" : "zk-greeting-text"}
        >
          {displayText.value}
        </text>
      </svg>
    </div>
  );
}
