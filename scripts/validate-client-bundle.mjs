import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const dist = new URL("../dist/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL(".vite/manifest.json", dist), "utf8"));
const homepage = "index.html";
const detail = "src/views/DetailViews.tsx";
const initial = new Set();
const assets = new Set();

function visit(id) {
  if (initial.has(id)) return;
  const chunk = manifest[id];
  assert(chunk, `Missing static dependency: ${id}`);
  initial.add(id);
  if (chunk.file.endsWith(".js")) assets.add(chunk.file);
  for (const imported of chunk.imports ?? []) visit(imported);
}

visit(homepage);
assert(manifest[detail]?.isDynamicEntry, "Missing lazy detail entry");
assert(!initial.has(detail), "The detail view is being shipped on initial home load");

const gzipBytes = (files) => [...files].reduce(
  (sum, file) => sum + gzipSync(readFileSync(new URL(file, dist))).length,
  0,
);
const homepageGzip = gzipBytes(assets);
const totalGzip = gzipBytes(new Set(Object.values(manifest).map(({ file }) => file).filter((file) => file.endsWith(".js"))));
console.log(`JavaScript gzip bytes: ${homepageGzip} initial, ${totalGzip} total`);
assert(homepageGzip <= 72_000, "Homepage JavaScript exceeds the 72,000-byte gzip budget");
