const COPILOT_STREAMS = [
  { key: "cp-0", d: "M 150 165 C 175 165, 175 122, 200 122" },
  { key: "cp-1", d: "M 150 195 C 175 195, 175 238, 200 238" },
  { key: "cp-2", d: "M 325 122 C 350 122, 350 165, 375 165" },
  { key: "cp-3", d: "M 325 238 C 350 238, 350 195, 375 195" },
  { key: "cp-4", d: "M 500 180 L 522 180" },
];

const AUTO_STREAMS = [
  { key: "au-0", d: "M 165 96 L 240 96" },
  { key: "au-1", d: "M 368 96 L 435 96" },
  { key: "au-2", d: "M 495 127 C 520 175, 455 230, 416 230" },
  { key: "au-3", d: "M 345 262 L 257 262" },
  { key: "au-4", d: "M 115 262 C 55 250, 40 165, 105 127" },
];

const RADAR_STREAMS = [
  { key: "rd-0", d: "M 395 125 C 375 165, 340 160, 300 180" },
  { key: "rd-1", d: "M 205 110 C 235 160, 260 155, 300 180" },
  { key: "rd-2", d: "M 420 255 C 380 220, 345 210, 300 180" },
  { key: "rd-3", d: "M 180 245 C 220 215, 255 210, 300 180" },
  { key: "rd-4", d: "M 205 110 C 165 155, 160 195, 180 245" },
];

const RADAR_OPPORTUNITIES = [
  {
    id: "OPP-01",
    cx: "395",
    cy: "125",
    badgeTransform: "translate(409, 111)",
    header: "OPP-01 · SCORE 94",
    name: "Automated Triage",
  },
  {
    id: "OPP-02",
    cx: "205",
    cy: "110",
    badgeTransform: "translate(81, 96)",
    header: "OPP-02 · SCORE 88",
    name: "Copilot Mesh",
  },
  {
    id: "OPP-03",
    cx: "420",
    cy: "255",
    badgeTransform: "translate(434, 241)",
    header: "OPP-03 · SCORE 81",
    name: "Autonomous Ops",
  },
  {
    id: "OPP-04",
    cx: "180",
    cy: "245",
    badgeTransform: "translate(56, 231)",
    header: "OPP-04 · SCORE 78",
    name: "Knowledge Fabric",
  },
];

export function CopilotSchematic() {
  return (
    <div class="zk-schematic zk-grid-lines-bg" aria-hidden="true">
      <svg viewBox="0 0 600 360" fill="none" xmlns="http://www.w3.org/2000/svg" class="zk-svg-full">
        {COPILOT_STREAMS.map((item) => (
          <g key={item.key}>
            <path d={item.d} fill="none" class="zk-svg-rail-20" stroke-width="1.2" stroke-dasharray="3 3" />
            <path
              d={item.d}
              fill="none"
              class="zk-svg-stroke-ink zk-schematic-flow"
              stroke-width="2"
              stroke-linecap="round"
              stroke-dasharray="28 150"
            />
          </g>
        ))}

        {/* Stage 1: User Query / Intent Engine */}
        <g transform="translate(38, 140)">
          <rect width="112" height="80" class="zk-svg-node" stroke-width="1.2" />
          <path d="M 0 26 L 112 26" class="zk-svg-rail-15" stroke-width="1" />
          <text x="10" y="17" class="zk-svg-step">01 · INPUT</text>
          <text x="10" y="46" class="zk-svg-bold">INTENT ENGINE</text>
          <text x="10" y="62" class="zk-svg-sub">Semantic Parsing &amp; Mask</text>
          <circle cx="112" cy="40" r="3.5" class="zk-svg-fill-ink zk-pulse-dot" />
        </g>

        {/* Stage 2A: Hybrid RAG Retrieval */}
        <g transform="translate(200, 82)">
          <rect width="125" height="78" class="zk-svg-node" stroke-width="1.2" />
          <path d="M 0 26 L 125 26" class="zk-svg-rail-15" stroke-width="1" />
          <text x="10" y="17" class="zk-svg-step">02A · RETRIEVAL</text>
          <text x="10" y="46" class="zk-svg-bold">HYBRID RAG MESH</text>
          <text x="10" y="62" class="zk-svg-sub">Dense Vector + BM25</text>
        </g>

        {/* Stage 2B: Security & ACL Zero-Trust Gateway */}
        <g transform="translate(200, 198)">
          <rect width="125" height="78" class="zk-svg-node" stroke-width="1.2" />
          <path d="M 0 26 L 125 26" class="zk-svg-rail-15" stroke-width="1" />
          <text x="10" y="17" class="zk-svg-step">02B · SECURITY</text>
          <text x="10" y="46" class="zk-svg-bold">ACL ZERO-TRUST</text>
          <text x="10" y="62" class="zk-svg-sub">Entitlement &amp; Vault</text>
          <path d="M 6 34 L 119 34" class="zk-svg-stroke-ink zk-scan-line" stroke-width="1.2" stroke-dasharray="4 4" />
        </g>

        {/* Stage 3: Supervised LLM Synthesis */}
        <g transform="translate(375, 140)">
          <rect width="125" height="80" class="zk-svg-node" stroke-width="1.2" />
          <path d="M 0 26 L 125 26" class="zk-svg-rail-15" stroke-width="1" />
          <text x="10" y="17" class="zk-svg-step">03 · SYNTHESIS</text>
          <text x="10" y="46" class="zk-svg-bold">LLM SYNTHESIS</text>
          <text x="10" y="62" class="zk-svg-sub">Citation Proof &amp; Grounding</text>
        </g>

        {/* Stage 4: Verified Cryptographic Output Node */}
        <g transform="translate(540, 180)">
          <circle cx="0" cy="0" r="24" class="zk-svg-ping-ring" stroke-width="1.5" fill="none" />
          <circle cx="0" cy="0" r="26" class="zk-svg-node" stroke-width="1.2" stroke-dasharray="3 3" />
          <circle cx="0" cy="0" r="19" class="zk-svg-fill-action" />
          <text x="-8" y="4" class="zk-svg-ok-text">OK</text>
        </g>
      </svg>
    </div>
  );
}

export function AutonomousSchematic() {
  return (
    <div class="zk-schematic zk-grid-lines-bg" aria-hidden="true">
      <svg viewBox="0 0 600 360" fill="none" xmlns="http://www.w3.org/2000/svg" class="zk-svg-full">
        {AUTO_STREAMS.map((item) => (
          <g key={item.key}>
            <path d={item.d} fill="none" class="zk-svg-rail-20" stroke-width="1.2" stroke-dasharray="3 3" />
            <path
              d={item.d}
              fill="none"
              class="zk-svg-stroke-ink zk-schematic-flow"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-dasharray="26 140"
            />
          </g>
        ))}

        {/* Node 1: Event Ingest */}
        <g transform="translate(45, 65)">
          <rect width="120" height="62" class="zk-svg-node" stroke-width="1.2" />
          <path d="M 0 22 L 120 22" class="zk-svg-rail-15" stroke-width="1" />
          <text x="8" y="15" class="zk-svg-step">01 · TRIGGER</text>
          <text x="8" y="38" class="zk-svg-bold-sm">EVENT INGEST</text>
          <text x="8" y="52" class="zk-svg-sub-sm">PubSub Streaming Queue</text>
        </g>

        {/* Node 2: Durable State Machine */}
        <g transform="translate(240, 65)">
          <rect width="128" height="62" class="zk-svg-node" stroke-width="1.4" />
          <path d="M 0 22 L 128 22" class="zk-svg-rail-15" stroke-width="1" />
          <text x="8" y="15" class="zk-svg-step">02 · ORCHESTRATOR</text>
          <text x="8" y="38" class="zk-svg-bold-sm">STATE MACHINE</text>
          <text x="8" y="52" class="zk-svg-sub-sm">Durable Checkpoints</text>
          <circle cx="118" cy="12" r="3" class="zk-svg-fill-ink zk-pulse-dot" />
        </g>

        {/* Node 3: Agent Sandbox Runner */}
        <g transform="translate(435, 65)">
          <rect width="120" height="62" class="zk-svg-node" stroke-width="1.2" />
          <path d="M 0 22 L 120 22" class="zk-svg-rail-15" stroke-width="1" />
          <text x="8" y="15" class="zk-svg-step">03 · EXECUTION</text>
          <text x="8" y="38" class="zk-svg-bold-sm">AGENT RUNNER</text>
          <text x="8" y="52" class="zk-svg-sub-sm">Sandboxed Tool Actions</text>
        </g>

        {/* Node 4: Supervisor Gate */}
        <g transform="translate(345, 230)">
          <rect width="142" height="65" class="zk-svg-node" stroke-width="1.2" stroke-dasharray="3 3" />
          <path d="M 0 22 L 142 22" class="zk-svg-rail-15" stroke-width="1" />
          <text x="10" y="15" class="zk-svg-step">04 · GOVERNANCE</text>
          <text x="10" y="38" class="zk-svg-bold-sm">SUPERVISOR GATE</text>
          <text x="10" y="54" class="zk-svg-bold-xs">CONFIDENCE &gt; 98%</text>
          <circle cx="130" cy="12" r="5" class="zk-svg-ping-ring" stroke-width="1.2" fill="none" />
        </g>

        {/* Node 5: Immutable Audit Ledger */}
        <g transform="translate(115, 230)">
          <rect width="142" height="65" class="zk-svg-node" stroke-width="1.2" />
          <path d="M 0 22 L 142 22" class="zk-svg-rail-15" stroke-width="1" />
          <text x="10" y="15" class="zk-svg-step">05 · IMMUTABILITY</text>
          <text x="10" y="38" class="zk-svg-bold-sm">AUDIT LEDGER</text>
          <text x="10" y="54" class="zk-svg-sub-sm">Cryptographic Tamper-Proof</text>
          <circle cx="130" cy="12" r="3" class="zk-svg-fill-ink" />
        </g>
      </svg>
    </div>
  );
}

export function RadarSchematic() {
  return (
    <div class="zk-schematic zk-grid-lines-bg" aria-hidden="true">
      <svg viewBox="0 0 600 360" fill="none" xmlns="http://www.w3.org/2000/svg" class="zk-svg-full">
        {/* Polar Horizon Concentric Circles */}
        <circle cx="300" cy="180" r="155" class="zk-svg-rail-15" stroke-width="1.2" />
        <circle cx="300" cy="180" r="135" class="zk-svg-rail-25" stroke-width="1" stroke-dasharray="4 4" />
        <circle cx="300" cy="180" r="95" class="zk-svg-rail-30" stroke-width="1.2" />
        <circle cx="300" cy="180" r="55" class="zk-svg-rail-40" stroke-width="1" stroke-dasharray="3 3" />

        {/* Quadrant Crosshair Axes */}
        <path d="M 120 180 L 480 180 M 300 15 L 300 345" class="zk-svg-rail-20" stroke-width="1" stroke-dasharray="4 4" />

        {/* Axis & Horizon Labels */}
        <text x="306" y="28" class="zk-svg-axis">VALUE ↑</text>
        <text x="440" y="174" class="zk-svg-axis">FEASIBILITY →</text>
        <text x="308" y="132" class="zk-svg-horizon">H1 · EFFICIENCY</text>
        <text x="308" y="92" class="zk-svg-horizon">H2 · AUGMENTATION</text>
        <text x="308" y="52" class="zk-svg-horizon">H3 · AUTONOMOUS</text>

        {/* Rotating Radar Sweep Beam (Pure CSS GPU rotation) */}
        <g class="zk-radar-sweep">
          <path d="M 300 180 L 455 180 A 155 155 0 0 0 442 118 Z" class="zk-svg-sweep-cone" />
          <path d="M 300 180 L 455 180" class="zk-svg-stroke-ink" stroke-width="1.6" />
        </g>

        {/* Flowing Stream Vector Paths */}
        {RADAR_STREAMS.map((item) => (
          <g key={item.key}>
            <path d={item.d} fill="none" class="zk-svg-rail-15" stroke-width="1" stroke-dasharray="2 3" />
            <path
              d={item.d}
              fill="none"
              class="zk-svg-stroke-ink zk-schematic-flow"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-dasharray="32 180"
            />
          </g>
        ))}

        {/* Central Enterprise Core Hub */}
        <circle cx="300" cy="180" r="18" class="zk-svg-ping-ring" stroke-width="1.5" fill="none" />
        <circle cx="300" cy="180" r="12" class="zk-svg-node" stroke-width="1.5" />
        <circle cx="300" cy="180" r="5" class="zk-svg-fill-ink" />

        {/* Plotted Opportunity Nodes & Telemetry Badges */}
        {RADAR_OPPORTUNITIES.map((opp) => (
          <g key={opp.id}>
            <circle cx={opp.cx} cy={opp.cy} r="10" class="zk-svg-ping-ring" stroke-width="1.2" fill="none" />
            <circle cx={opp.cx} cy={opp.cy} r="5" class="zk-svg-fill-ink zk-pulse-dot" />
            <g transform={opp.badgeTransform}>
              <rect width="112" height="28" class="zk-svg-node" stroke-width="1" />
              <path d="M 0 6 L 0 22" class="zk-svg-stroke-ink" stroke-width="2.5" stroke-linecap="round" />
              <text x="8" y="13" class="zk-svg-bold-xs">{opp.header}</text>
              <text x="8" y="23" class="zk-svg-sub-sm">{opp.name}</text>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function CaseSchematic(props: { type?: "copilot" | "autonomous" | "radar"; getType?: () => "copilot" | "autonomous" | "radar" }) {
  const resolved = props.getType ? props.getType() : (props.type ?? "copilot");
  if (resolved === "copilot") return <CopilotSchematic />;
  if (resolved === "autonomous") return <AutonomousSchematic />;
  return <RadarSchematic />;
}
