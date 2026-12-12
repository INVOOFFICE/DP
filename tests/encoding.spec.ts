import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const ROOT = process.cwd();
const SKIP = new Set(["node_modules", "dist", ".git", ".astro", ".wrangler", "_encoding_backup"]);
const TEXT_EXT = new Set([".astro", ".ts", ".js", ".mjs", ".cjs", ".json", ".md", ".html", ".css", ".yml", ".yaml", ".txt", ".xml", ".toml", ".svg"]);
const INCLUDE_NAMES = new Set([".editorconfig", ".gitignore", "_headers", "_redirects", "robots.txt", ".env.example", ".dev.vars.example", "AGENTS.md", "README.md", "MIGRATION_MAP.json", "playwright.config.ts", "lighthouserc.cjs", "lychee.toml"]);

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else if (TEXT_EXT.has(extname(name).toLowerCase()) || INCLUDE_NAMES.has(name)) out.push(p);
  }
  return out;
}

function hasMojibake(text) {
  // Common mojibake markers: UTF-8 bytes misread as Latin-1/CP1252, replacement char,
  // and project-specific corruption seen in this repo (Latin Extended chars in FR/ES text).
  const patterns = [
    /\u00C3[\u0080-\u00BF]/g,               // Ãx
    /\u00C2[\u00A0-\u00BF]/g,               // Âx
    /\u00E2(?:\u20AC|\u201A|\u201E|\u2020|\u2021|\u02C6|\u2030|\u0160|\u2039|\u0152|\u017D|\u2018|\u2019|\u201C|\u201D|\u2022|\u2013|\u2014|\u02DC|\u2122|\u0161|\u203A|\u0153|\u017E|\u0178)/g, // â...
    /\uFFFD/g,                               // replacement char
    /[\u01B8\u01EE\u01EF]/g,                 // Ƹ Ǯ ǯ-like corruption variants
    /\u01F8/g,                               // Ǹ (seen in corrupted FR text)
  ];
  const hits = [];
  for (const re of patterns) {
    const m = text.match(re);
    if (m) hits.push(...m.slice(0, 3));
  }
  return hits;
}

test("source files contain no mojibake markers and are UTF-8 without BOM", async () => {
  const bad = [];
  for (const file of walk(ROOT)) {
    const rel = file.slice(ROOT.length + 1).replace(/\\/g, "/");
    if (rel === "tests/encoding.spec.ts") continue; // this test intentionally contains marker patterns
    const buf = readFileSync(file);
    if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
      bad.push(`${rel}: UTF-8 BOM`);
    }
    const text = buf.toString("utf8");
    const m = hasMojibake(text);
    if (m.length) bad.push(`${rel}: ${m.slice(0, 3).join(" ")}`);
  }
  expect(bad, `Encoding issues found:\n${bad.join("\n")}`).toEqual([]);
});

test("built HTML pages declare UTF-8 and contain no mojibake markers", async () => {
  const dist = join(ROOT, "dist");
  const htmlFiles = [];
  function walkHtml(dir) {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      const st = statSync(p);
      if (st.isDirectory()) walkHtml(p);
      else if (name.endsWith(".html")) htmlFiles.push(p);
    }
  }
  walkHtml(dist);
  expect(htmlFiles.length).toBeGreaterThan(0);
  const bad = [];
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    if (!/charset="?utf-8"?/i.test(html)) bad.push(`${file}: missing charset utf-8`);
    const m = hasMojibake(html);
    if (m.length) bad.push(`${file}: ${m.slice(0, 3).join(" ")}`);
  }
  expect(bad, `Built HTML encoding issues:\n${bad.slice(0, 20).join("\n")}`).toEqual([]);
});
