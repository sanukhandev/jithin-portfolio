import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

// Dynamic tsx runner wrapper: invoke scripts/prerender-worker.ts via tsx
import { execFileSync } from "node:child_process";

const tsxBin = path.join(
  rootDir,
  "node_modules",
  ".bin",
  process.platform === "win32" ? "tsx.cmd" : "tsx"
);

execFileSync(tsxBin, [path.join(__dirname, "prerender-worker.ts")], {
  cwd: rootDir,
  stdio: "inherit",
  shell: process.platform === "win32",
});

// Pre-compress all static text/code assets with Brotli (level 11) and Gzip (level 9)
const COMPRESSIBLE_EXT = new Set([".html", ".js", ".css", ".svg", ".xml", ".txt", ".json", ".webmanifest"]);

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, results);
    } else {
      results.push(full);
    }
  }
  return results;
}

const files = walk(distDir);
let compressedCount = 0;

for (const file of files) {
  const ext = path.extname(file);
  if (!COMPRESSIBLE_EXT.has(ext)) continue;
  const content = fs.readFileSync(file);
  if (content.length < 256) continue;

  const br = zlib.brotliCompressSync(content, {
    params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 },
  });
  fs.writeFileSync(`${file}.br`, br);

  const gz = zlib.gzipSync(content, { level: 9 });
  fs.writeFileSync(`${file}.gz`, gz);
  compressedCount += 1;
}

console.log(`[prerender] Pre-compressed ${compressedCount} static assets (.br + .gz)`);
