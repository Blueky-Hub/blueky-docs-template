#!/usr/bin/env node
// Kiểm kho docs trước khi commit: node scripts/validate.mjs
// Không phụ thuộc gói nào. Thoát mã 1 nếu có lỗi.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warns = [];
const err = (m) => errors.push(m);

let cfg;
try {
  cfg = JSON.parse(readFileSync(join(root, 'docs.config.json'), 'utf8'));
} catch (e) {
  console.error('docs.config.json: ' + e.message);
  process.exit(1);
}
const langs = cfg.languages || [];
if (!langs.length) err('docs.config.json: "languages" is empty');
if (cfg.default && !langs.includes(cfg.default)) err(`docs.config.json: default "${cfg.default}" is not in languages`);
if (cfg.conflict && !['wp', 'repo', 'skip'].includes(cfg.conflict)) err('docs.config.json: conflict must be wp | repo | skip');

// Khoá trong cây điều hướng.
const nav = new Map();
const walk = (pages, parent, set) => {
  for (const p of pages || []) {
    const key = typeof p === 'string' ? p : p.page;
    if (!/^[a-z0-9][a-z0-9-]*$/.test(key || '')) { err(`nav: "${key}" is not a valid key (a-z, 0-9, -)`); continue; }
    if (nav.has(key)) { err(`nav: "${key}" appears twice`); continue; }
    nav.set(key, { parent, set });
    if (typeof p !== 'string') walk(p.pages, key, set);
  }
};
for (const s of cfg.sets || []) {
  if (!s.slug) err('a set has no slug');
  walk(s.pages, '', s.slug);
}

// File Markdown.
const files = {};
for (const l of langs) {
  const dir = join(root, 'src', l);
  if (!existsSync(dir)) { err(`src/${l}/ is missing`); continue; }
  files[l] = new Set();
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const key = f.slice(0, -3);
    files[l].add(key);
    if (!/^[a-z0-9][a-z0-9-]*$/.test(key)) err(`src/${l}/${f}: file name must be a-z, 0-9, - only`);
    const text = readFileSync(join(dir, f), 'utf8');
    const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
    if (!fm) { err(`src/${l}/${f}: missing frontmatter (--- title: … ---)`); continue; }
    if (!/^title\s*:\s*\S/m.test(fm[1])) err(`src/${l}/${f}: frontmatter needs a title`);
    if (/^# /m.test(text.slice(fm[0].length))) warns.push(`src/${l}/${f}: starts with an H1 (the title is the H1; start at ##)`);
    for (const m of text.matchAll(/\/assets\/([A-Za-z0-9][A-Za-z0-9._-]*)/g)) {
      if (!existsSync(join(root, 'assets', m[1]))) err(`src/${l}/${f}: /assets/${m[1]} does not exist`);
    }
    if (!nav.has(key)) warns.push(`src/${l}/${f}: not in docs.config.json (it will sit at the top level, outside any set)`);
  }
}
for (const key of nav.keys()) {
  if (!langs.some((l) => files[l]?.has(key))) err(`nav: "${key}" has no file in src/*/`);
}
for (const l of langs.filter((x) => x !== (cfg.default || langs[0]))) {
  for (const key of files[l] || []) {
    if (!files[cfg.default || langs[0]]?.has(key)) warns.push(`src/${l}/${key}.md has no ${(cfg.default || langs[0])} version (translations pair by file name)`);
  }
}

warns.forEach((w) => console.warn('! ' + w));
if (errors.length) {
  errors.forEach((e) => console.error('✗ ' + e));
  console.error(`\n${errors.length} error(s)`);
  process.exit(1);
}
console.log('✓ docs repo looks good' + (warns.length ? ` (${warns.length} warning(s))` : ''));
