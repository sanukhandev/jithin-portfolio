import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES, getDirection } from "../src/i18n/config";
import { pillars } from "../src/content/pillars";
import { approachStages } from "../src/content/approach";
import { caseStudies } from "../src/content/work";
import { insights } from "../src/content/insights";
import { parseRoute, resolveRouteSeo } from "../src/lib/router";
import { renderHeadMetaTags } from "../src/lib/seo";
import { renderStaticRouteBody } from "../src/lib/ssr-html";
import {
  generateLlmsFullTxt,
  generateLlmsTxt,
  generateRobotsText,
  generateSitemapXml,
} from "../src/lib/discovery";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(templatePath)) {
  throw new Error("dist/index.html not found. Run vite build before prerender.");
}

const template = fs.readFileSync(templatePath, "utf8");

function buildHtmlForPath(urlPath: string): string {
  const route = parseRoute(urlPath);
  const { meta, jsonLd } = resolveRouteSeo(route);
  const dir = getDirection(route.locale);
  const headTags = renderHeadMetaTags(meta, jsonLd);
  const bodyHtml = renderStaticRouteBody(route);

  return template
    .replace('<html lang="en" dir="ltr">', `<html lang="${route.locale}" dir="${dir}">`)
    .replace("<!--ZAAKIY_HEAD-->", headTags)
    .replace("<!--ZAAKIY_APP-->", bodyHtml);
}

function writeRouteHtml(urlPath: string): void {
  const html = buildHtmlForPath(urlPath);
  const rel = urlPath.replace(/^\/+/, "");
  const outDir = path.join(distDir, rel);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
}

const routesToPrerender: string[] = [];

for (const locale of LOCALES) {
  routesToPrerender.push(`/${locale}`);
  routesToPrerender.push(`/${locale}/about`);
  for (const p of pillars) routesToPrerender.push(`/${locale}/pillars/${p.slug}`);
  for (const s of approachStages) routesToPrerender.push(`/${locale}/approach/${s.slug}`);
  for (const w of caseStudies) routesToPrerender.push(`/${locale}/work/${w.slug}`);
  for (const i of insights) routesToPrerender.push(`/${locale}/insights/${i.slug}`);
}

for (const r of routesToPrerender) {
  writeRouteHtml(r);
}

// Root index.html defaults to English SSG content (server.mjs geo-redirects / dynamically)
fs.writeFileSync(templatePath, buildHtmlForPath("/en"), "utf8");
fs.writeFileSync(path.join(distDir, "404.html"), buildHtmlForPath("/en/not-found"), "utf8");

// Emit SEO / AEO / GEO machine discovery files
fs.writeFileSync(path.join(distDir, "sitemap.xml"), generateSitemapXml(), "utf8");
fs.writeFileSync(path.join(distDir, "robots.txt"), generateRobotsText(), "utf8");
fs.writeFileSync(path.join(distDir, "llms.txt"), generateLlmsTxt(), "utf8");
fs.writeFileSync(path.join(distDir, "llms-full.txt"), generateLlmsFullTxt(), "utf8");

console.log(
  `[prerender] Emitted ${routesToPrerender.length} localized SSG pages + sitemap.xml + robots.txt + llms.txt + llms-full.txt`
);
