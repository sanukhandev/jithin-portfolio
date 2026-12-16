import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { parseRoute, resolveRouteSeo } from "../src/lib/router";
import { renderStaticRouteBody } from "../src/lib/ssr-html";

describe("ZaakiyJS Routing, SSG HTML & Zero-React Integrity", () => {
  it("parses all localized home, about, pillar, approach, work, and insight routes", () => {
    expect(parseRoute("/en")).toEqual({ kind: "home", locale: "en" });
    expect(parseRoute("/it/about")).toEqual({ kind: "about", locale: "it" });
    expect(parseRoute("/ar/work/ai-opportunity-radar")).toEqual({
      kind: "work",
      locale: "ar",
      slug: "ai-opportunity-radar",
    });
    expect(parseRoute("/en/pillars/ai-strategy-adoption")).toEqual({
      kind: "pillar",
      locale: "en",
      slug: "ai-strategy-adoption",
    });
    expect(parseRoute("/it/insights/beyond-the-ai-demo")).toEqual({
      kind: "insight",
      locale: "it",
      slug: "beyond-the-ai-demo",
    });
    expect(parseRoute("/en/non-existent-path").kind).toBe("not-found");
  });

  it("renders semantic SSG HTML with landmarks and localized copy for en, it, ar", () => {
    const enHtml = renderStaticRouteBody(parseRoute("/en"));
    expect(enHtml).toContain("<header");
    expect(enHtml).toContain("<main id=\"main-content\"");
    expect(enHtml).toContain("<footer");
    expect(enHtml).toContain("Jithin K");

    const arHtml = renderStaticRouteBody(parseRoute("/ar"));
    expect(arHtml).toContain("نصمّم ما يأتي بعد ذلك.");

    const workSeo = resolveRouteSeo(parseRoute("/en/work/enterprise-copilot-blueprint"));
    expect(workSeo.meta.title).toContain("Enterprise Copilot Blueprint");
    expect(workSeo.jsonLd.length).toBeGreaterThanOrEqual(2);
  });

  it("contains zero React or Next.js dependencies in package.json", () => {
    const pkg = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), "package.json"), "utf8")
    ) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string> };
    const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
    expect(allDeps["react"]).toBeUndefined();
    expect(allDeps["react-dom"]).toBeUndefined();
    expect(allDeps["next"]).toBeUndefined();
    expect(allDeps["motion"]).toBeUndefined();
    expect(allDeps["lucide-react"]).toBeUndefined();
    expect(allDeps["@zaakiyjs/core"]).toBeDefined();
    expect(allDeps["@zaakiyjs/dom"]).toBeDefined();
    expect(allDeps["@zaakiyjs/signals"]).toBeDefined();
    expect(allDeps["@zaakiyjs/seo"]).toBeDefined();
    expect(allDeps["@zaakiyjs/motion"]).toBeDefined();
  });
});
