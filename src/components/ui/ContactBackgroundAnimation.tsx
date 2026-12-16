const STREAM_PATHS = [
  { key: "cb-0", d: "M -60 180 C 220 80, 420 280, 720 240 C 1020 200, 1220 380, 1500 220" },
  { key: "cb-1", d: "M -40 480 C 240 600, 460 360, 720 440 C 980 520, 1200 280, 1480 460" },
  { key: "cb-2", d: "M 0 320 C 320 220, 540 420, 720 320 C 900 220, 1120 420, 1440 320" },
  { key: "cb-3", d: "M 120 -40 C 280 180, 520 260, 720 300 C 920 340, 1160 420, 1320 680" },
  { key: "cb-4", d: "M 100 700 C 300 480, 540 380, 720 340 C 900 300, 1140 220, 1340 -20" },
];

const CROSSHAIRS = [
  { key: "ch-0", transform: "translate(180, 140)" },
  { key: "ch-1", transform: "translate(1260, 140)" },
  { key: "ch-2", transform: "translate(180, 560)" },
  { key: "ch-3", transform: "translate(1260, 560)" },
  { key: "ch-4", transform: "translate(420, 350)" },
  { key: "ch-5", transform: "translate(1020, 350)" },
];

export function ContactBackgroundAnimation() {
  return (
    <div class="zk-contact-bg zk-grid-dots-bg" aria-hidden="true">
      <svg
        viewBox="0 0 1440 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="zk-contact-bg-svg"
      >
        {STREAM_PATHS.map((item) => (
          <g key={item.key}>
            <path d={item.d} class="zk-svg-rail" stroke-width="1" stroke-dasharray="3 4" />
            <path
              d={item.d}
              fill="none"
              class="zk-svg-stroke-ink zk-contact-stream"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-dasharray="90 540"
            />
          </g>
        ))}

        {CROSSHAIRS.map((pt) => (
          <g key={pt.key} transform={pt.transform}>
            <path d="M -6 0 L 6 0 M 0 -6 L 0 6" class="zk-svg-rail" stroke-width="1" />
            <circle cx="0" cy="0" r="1.5" class="zk-svg-fill-muted" />
          </g>
        ))}
      </svg>
    </div>
  );
}
