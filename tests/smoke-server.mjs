import { spawn } from "node:child_process";

const PORT = 3008;
const BASE_URL = `http://localhost:${PORT}`;

console.log("Starting ZaakiyJS production server on port", PORT);
const server = spawn(process.execPath, ["server.mjs"], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: ["ignore", "pipe", "pipe"],
});

server.stdout.on("data", (data) => console.log(`[server stdout]: ${data}`));
server.stderr.on("data", (data) => console.error(`[server stderr]: ${data}`));

async function waitForServer(url, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const res = await fetch(`${url}/en`);
      if (res.status === 200) return true;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("Server failed to start within timeout");
}

async function runSmokeTests() {
  try {
    await waitForServer(BASE_URL);
    console.log("ZaakiyJS server ready. Executing HTTP smoke tests...");

    // 1. Geo & cookie redirects
    const checks = [
      { label: "default", headers: {}, expected: "/en" },
      { label: "IT geo", headers: { "x-vercel-ip-country": "IT" }, expected: "/it" },
      { label: "SA geo", headers: { "cf-ipcountry": "SA" }, expected: "/ar" },
      { label: "AE geo", headers: { "cf-ipcountry": "AE" }, expected: "/ar" },
      { label: "it-IT accept-language", headers: { "accept-language": "it-IT,it;q=0.9" }, expected: "/it" },
      { label: "cookie override", headers: { "cf-ipcountry": "AE", cookie: "NEXT_LOCALE=it" }, expected: "/it" },
    ];

    for (const c of checks) {
      const res = await fetch(`${BASE_URL}/`, { redirect: "manual", headers: c.headers });
      const loc = res.headers.get("location") || "";
      if (res.status !== 307 || !loc.endsWith(c.expected)) {
        throw new Error(`[${c.label}] Expected 307 -> ${c.expected}, got ${res.status} -> ${loc}`);
      }
    }

    // 2. EN/IT/AR SSG HTML + Security Headers + Brotli
    const enRes = await fetch(`${BASE_URL}/en`, { headers: { "accept-encoding": "br" } });
    const enHtml = await enRes.text();
    if (enRes.headers.get("x-frame-options") !== "DENY") throw new Error("Missing X-Frame-Options: DENY");
    if (enRes.headers.get("x-content-type-options") !== "nosniff") throw new Error("Missing nosniff");
    if (enRes.headers.get("content-encoding") !== "br") throw new Error("Expected Brotli encoding");
    if (!enHtml.includes('lang="en"') || !enHtml.includes("Jithin K") || !enHtml.includes("FAQPage")) {
      throw new Error("EN page missing expected SSG/AEO content");
    }

    const itHtml = await (await fetch(`${BASE_URL}/it`)).text();
    if (!itHtml.includes('lang="it"') || !itHtml.includes("Progettare")) {
      throw new Error("IT page missing Italian SSG content");
    }

    const arHtml = await (await fetch(`${BASE_URL}/ar`)).text();
    if (!arHtml.includes('lang="ar"') || !arHtml.includes('dir="rtl"') || !arHtml.includes("الرئيس التنفيذي للابتكار")) {
      throw new Error("AR page missing RTL or Arabic SSG content");
    }

    // 3. Deep routes
    const deepChecks = [
      ["/en/work/ai-opportunity-radar", "AI Opportunity Radar"],
      ["/it/insights/beyond-the-ai-demo", "Oltre la demo IA"],
      ["/en/pillars/ai-strategy-adoption", "AI Strategy &amp; Adoption"],
      ["/en/approach/discover-opportunity-assessment", "Discover"],
      ["/en/about", "Jithin K"],
    ];
    for (const [route, needle] of deepChecks) {
      const r = await fetch(`${BASE_URL}${route}`);
      const t = await r.text();
      if (r.status !== 200 || !t.includes(needle)) {
        throw new Error(`Deep route ${route} failed (${r.status})`);
      }
    }

    // 4. Discovery files
    const sitemap = await (await fetch(`${BASE_URL}/sitemap.xml`)).text();
    if (!sitemap.includes("<urlset") || !sitemap.includes("hreflang=")) throw new Error("Invalid sitemap.xml");

    const robots = await (await fetch(`${BASE_URL}/robots.txt`)).text();
    if (!robots.includes("GPTBot") || !robots.includes("Sitemap:")) throw new Error("Invalid robots.txt");

    const llms = await (await fetch(`${BASE_URL}/llms.txt`)).text();
    if (!llms.includes("Chief Innovation Officer")) throw new Error("Invalid llms.txt");

    const llmsFull = await (await fetch(`${BASE_URL}/llms-full.txt`)).text();
    if (!llmsFull.includes("Full Knowledge Base")) throw new Error("Invalid llms-full.txt");

    const svgIcon = await (await fetch(`${BASE_URL}/icon.svg`)).text();
    if (!svgIcon.includes("JK")) throw new Error("Invalid icon.svg");

    // 5. Contact API endpoint
    const contactRes = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Smoke Test",
        email: "smoke@example.com",
        message: "Testing ZaakiyJS production server contact endpoint.",
      }),
    });
    if (contactRes.status !== 200) throw new Error(`Contact API failed with ${contactRes.status}`);

    console.log("All ZaakiyJS HTTP smoke tests PASSED!");
  } finally {
    server.kill();
  }
}

runSmokeTests()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Smoke test failure:", err);
    server.kill();
    process.exit(1);
  });
