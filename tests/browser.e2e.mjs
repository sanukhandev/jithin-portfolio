import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { spawn } from "child_process";
import fs from "fs";
import path from "path";

const PORT = 3009;
const BASE_URL = `http://localhost:${PORT}`;

const VIEWPORTS = [
  { name: "mobile-compact", width: 320, height: 600 },
  { name: "mobile-standard", width: 375, height: 667 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop-small", width: 1024, height: 768 },
  { name: "desktop-large", width: 1440, height: 900 },
];

const LOCALES = ["en", "it", "ar"];

const SCREENSHOTS_DIR = path.resolve(process.env.PLAYWRIGHT_SCREENSHOTS_DIR || "./reports/screenshots");
if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

console.log("Starting ZaakiyJS server for e2e tests on port", PORT);
const server = spawn(process.execPath, ["server.mjs"], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: ["ignore", "pipe", "pipe"],
});

async function waitForServer(url, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const res = await fetch(`${url}/en`);
      if (res.status === 200) return true;
    } catch {
      // wait
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error("Server failed to start within timeout");
}

async function runBrowserTests() {
  await waitForServer(BASE_URL);
  console.log("Server ready. Launching headless Chromium browser...");

  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath, args: ["--disable-gpu", "--no-zygote"] } : {}),
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  const results = {
    viewportsTested: [],
    localesTested: [],
    mobileMenuTested: false,
    themeToggleTested: false,
    horizontalScrollOverflowPassed: true,
  };

  try {
    // 1. Test each locale at standard desktop (1440px)
    for (const locale of LOCALES) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`${BASE_URL}/${locale}`, { waitUntil: "networkidle" });

      // Verify HTML attributes
      const lang = await page.getAttribute("html", "lang");
      const dir = await page.getAttribute("html", "dir");
      console.log(`[Locale ${locale}]: lang=${lang}, dir=${dir}`);

      if (locale === "ar" && dir !== "rtl") {
        throw new Error("Arabic page failed RTL check!");
      }

      // Check for horizontal overflow
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      if (scrollWidth > clientWidth) {
        console.error(`Horizontal overflow detected in ${locale} at 1440px: scrollWidth=${scrollWidth}, clientWidth=${clientWidth}`);
        results.horizontalScrollOverflowPassed = false;
      }

      // Take screenshot
      await page.screenshot({
        path: path.join(SCREENSHOTS_DIR, `${locale}-desktop.png`),
        fullPage: false,
      });

      results.localesTested.push(locale);
    }

    // 2. Test all required viewport widths: 320, 375, 768, 1024, 1440px
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(`${BASE_URL}/en`, { waitUntil: "networkidle" });

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      const hasOverflow = scrollWidth > clientWidth;
      console.log(`[Viewport ${vp.name} (${vp.width}x${vp.height})]: scrollWidth=${scrollWidth}, clientWidth=${clientWidth}, overflow=${hasOverflow}`);

      if (hasOverflow) {
        results.horizontalScrollOverflowPassed = false;
      }

      await page.screenshot({
        path: path.join(SCREENSHOTS_DIR, `en-${vp.name}.png`),
      });

      results.viewportsTested.push(vp.name);
    }

    // 3. Test Mobile Navigation drawer (at 375px)
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${BASE_URL}/en`, { waitUntil: "networkidle" });

    // Open mobile menu
    const menuBtn = page.getByRole("button", { name: /open menu/i });
    await menuBtn.click();
    await page.waitForTimeout(300);

    const drawer = page.getByRole("dialog", { name: /mobile navigation/i });
    const isDrawerVisible = await drawer.isVisible();
    console.log(`[Mobile Menu]: Open dialog visible = ${isDrawerVisible}`);

    // Press Escape to close
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
    const isDrawerHidden = !(await drawer.isVisible());
    console.log(`[Mobile Menu]: Closed via Escape = ${isDrawerHidden}`);
    results.mobileMenuTested = isDrawerVisible && isDrawerHidden;

    // 4. Test Theme Toggle
    await page.goto(`${BASE_URL}/en`, { waitUntil: "networkidle" });
    const initialTheme = await page.getAttribute("html", "data-theme");
    console.log(`[Theme Toggle]: Initial theme = ${initialTheme}`);

    const themeToggleBtn = page.getByRole("button", { name: /switch to dark theme/i });
    await themeToggleBtn.click();
    await page.waitForTimeout(200);

    const toggledTheme = await page.getAttribute("html", "data-theme");
    console.log(`[Theme Toggle]: Toggled theme = ${toggledTheme}`);
    results.themeToggleTested = toggledTheme === "dark";

    // Screenshot dark theme
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, "en-dark-theme.png"),
    });

    // The cold homepage must not request the deferred detail view.
    const routeContext = await browser.newContext({ reducedMotion: "reduce" });
    try {
      const routePage = await routeContext.newPage();
      const errors = [];
      routePage.on("pageerror", (error) => errors.push(error.message));
      const detailChunk = /\/assets\/DetailViews-[^/]+\.js$/;
      const detailRequests = [];
      routePage.on("request", (request) => {
        if (detailChunk.test(request.url())) detailRequests.push(request.url());
      });
      await routePage.goto(`${BASE_URL}/en`, { waitUntil: "networkidle" });
      assert.equal(detailRequests.length, 0);

      // Delay the first detail view and race it against browser Back.
      let releaseChunk;
      const chunkGate = new Promise((resolve) => { releaseChunk = resolve; });
      await routePage.route(detailChunk, async (route) => {
        await chunkGate;
        await route.continue();
      });
      const workHref = "/en/work/ai-opportunity-radar";
      const homeTitle = await routePage.title();
      const requestedChunk = routePage.waitForRequest(detailChunk, { timeout: 4000 });
      await routePage.locator(`a[href="${workHref}"]`).first().evaluate((link) => link.click());
      await requestedChunk;
      assert.equal(await routePage.title(), homeTitle);
      assert.equal(await routePage.locator("main h1").count(), 1);
      await routePage.goBack();
      releaseChunk();
      await routePage.waitForLoadState("networkidle");
      assert.equal(new URL(routePage.url()).pathname, "/en");
      assert.equal(await routePage.title(), homeTitle);
      assert.equal(await routePage.locator("main h1").count(), 1);
      assert.equal(await routePage.locator("main article.zk-detail-page").count(), 0);

      await routePage.locator(`a[href="${workHref}"]`).first().evaluate((link) => link.click());
      await routePage.locator("main article.zk-detail-page h1").waitFor();
      assert.match(await routePage.title(), /AI Opportunity Radar/);
      assert.ok((await routePage.locator('link[rel="canonical"]').getAttribute("href")).endsWith(workHref));
      assert.deepEqual(errors, []);
      console.log("[Lazy detail]: cold home, deferred transition, Back race, title and canonical passed");
    } finally {
      await routeContext.close();
    }

    console.log("\n--- BROWSER SMOKE TEST RESULTS ---");
    console.log(JSON.stringify(results, null, 2));

    if (!results.horizontalScrollOverflowPassed || !results.themeToggleTested || !results.mobileMenuTested) {
      throw new Error("One or more browser checks failed");
    }

    console.log("All browser smoke tests PASSED successfully!");
  } finally {
    await browser.close();
    server.kill();
  }
}

runBrowserTests()
  .then(() => {
    process.exit(0);
  })
  .catch((err) => {
    console.error("Browser test failed:", err);
    server.kill();
    process.exit(1);
  });
