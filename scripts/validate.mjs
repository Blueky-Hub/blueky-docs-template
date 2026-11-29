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
    const isGroup = typeof p !== 'string' && Array.isArray(p.pages) && p.pages.length > 0;
    nav.set(key, { parent, set, group: isGroup });
    if (typeof p !== 'string') walk(p.pages, key, set);
  }
};
for (const s of cfg.sets || []) {
  if (!s.slug) err('a set has no slug');
  walk(s.pages, '', s.slug);
}

// Chất lượng (cảnh báo, không chặn): tiêu đề, mô tả, nội dung mỏng, liên kết, ảnh, trùng lặp.
// Ngưỡng khớp .agent/skills/blueky-write-docs/references/seo-and-quality.md.
const seen = { title: new Map(), description: new Map() };
const linked = new Set();
const linkedTo = [];
const quality = (l, f, key, fmText, body) => {
  const at = `src/${l}/${f}`;
  const field = (name) => {
    const m = new RegExp('^' + name + '\\s*:\\s*(.*)$', 'm').exec(fmText);
    return m ? m[1].trim().replace(/^(["'])(.*)\1$/, '$2') : '';
  };
  const status = field('status') || 'publish';
  const title = field('title');
  const desc = field('description');
  const dup = (kind, value) => {
    if (!value) return;
    const k = l + '|' + value.toLowerCase();
    if (seen[kind].has(k)) warns.push(`${at}: same ${kind} as ${seen[kind].get(k)}`);
    else seen[kind].set(k, at);
  };
  dup('title', title);
  dup('description', desc);
  for (const m of body.matchAll(/\]\(([a-z0-9][a-z0-9-]*)(?:#[^)]*)?\)/g)) if (m[1] !== key) linked.add(m[1]);
  // (link tới một nhóm: kiểm ở cuối, vì nhóm chưa chắc đã đọc xong)
  for (const m of body.matchAll(/\]\(([a-z0-9][a-z0-9-]*)(?:#[^)]*)?\)/g)) linkedTo.push([at, m[1]]);
  // Trang cha có trang con là NHÓM: chỉ gom nhóm, thân bài để trống (không link ở sidebar, không vào sitemap, mở URL thì chuyển sang trang con đầu).
  if (nav.get(key)?.group) {
    if (body.trim()) warns.push(`${at}: "${key}" has child pages, so it is a group and its body must stay empty (keep only title / description / icon). Put real content in a child page`);
    return;
  }
  if (status !== 'publish') return;
  if (title.length < 20 || title.length > 60) warns.push(`${at}: title is ${title.length} characters (aim for 20 to 60)`);
  if (!desc) warns.push(`${at}: no description (70 to 160 characters, used for SEO)`);
  else if (desc.length < 70 || desc.length > 160) warns.push(`${at}: description is ${desc.length} characters (aim for 70 to 160)`);
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^\s*(:::.*|@(step|tab)\b)/gm, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|\-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words < 120) warns.push(`${at}: thin content, ${words} words (merge it, add real content, or set status: draft)`);
  if (/\b(TBD|TODO|lorem ipsum|coming soon)\b/i.test(body)) warns.push(`${at}: contains a placeholder (TBD, TODO, lorem ipsum, coming soon)`);
  if (words >= 300 && (body.match(/^## /gm) || []).length < 2) warns.push(`${at}: long page with fewer than 2 "##" headings`);
  if (/^#{3} /m.test(body) && !/^## /m.test(body)) warns.push(`${at}: "###" heading with no "##" above it`);
  if ((body.match(/\]\((?!https?:|mailto:|\/assets\/|#)[^)\s]+\)/g) || []).length < 2) warns.push(`${at}: fewer than 2 internal links ([text](page-key))`);
  for (const m of body.matchAll(/!\[([^\]]*)\]\(([^)]*)\)/g)) if (!m[1].trim()) warns.push(`${at}: image ${m[2]} has no alt text`);
};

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
    quality(l, f, key, fm[1], text.slice(fm[0].length));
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

// Trang mồ côi: không trang nào trỏ tới và không phải trang gốc của một bộ.
const defLang = cfg.default || langs[0];
for (const key of files[defLang] || []) {
  const top = nav.get(key) && !nav.get(key).parent;
  if (nav.get(key)?.group) continue; // nhóm không có nội dung, không ai cần trỏ tới
  if (!linked.has(key) && !top && files[defLang].size > 1) warns.push(`src/${defLang}/${key}.md: no other page links to it (orphan)`);
}

// Link tới một nhóm: nhóm không có trang riêng (URL chuyển sang trang con đầu), nên trỏ thẳng tới trang con.
for (const [at, k] of linkedTo) if (nav.get(k)?.group) warns.push(`${at}: links to "${k}", which is a group (no page of its own). Link to the child page you mean`);

// brief.md: phạm vi và kho bài phải khớp docs.config.json.
const briefPath = join(root, 'brief.md');
if (!existsSync(briefPath)) {
  warns.push('brief.md is missing (run the blueky skill to create it: scope, readers, terms, product sources)');
} else {
  const brief = readFileSync(briefPath, 'utf8');
  if (/^\s*>?\s*Status:\s*empty/im.test(brief)) warns.push('brief.md is still empty (run the blueky skill)');
  else {
    const inv = brief.split(/^## /m).find((s) => /^Inventory\b/.test(s));
    const keys = new Set();
    for (const line of (inv || '').split(/\r?\n/)) {
      const m = /^\|\s*`?([a-z0-9][a-z0-9-]*)`?\s*\|/.exec(line);
      if (m && m[1] !== 'key') keys.add(m[1]);
    }
    if (inv) {
      for (const k of files[defLang] || []) if (!keys.has(k)) warns.push(`brief.md: page "${k}" is not in the Inventory table`);
      for (const k of keys) if (!files[defLang]?.has(k) && !/planned/i.test(new RegExp('^\\|\\s*`?' + k + '`?\\s*\\|.*$', 'm').exec(brief)?.[0] || '')) warns.push(`brief.md: Inventory lists "${k}" but src/${defLang}/${k}.md does not exist (status planned?)`);
    }
  }
}

warns.forEach((w) => console.warn('! ' + w));
if (errors.length) {
  errors.forEach((e) => console.error('✗ ' + e));
  console.error(`\n${errors.length} error(s)`);
  process.exit(1);
}
console.log('✓ docs repo looks good' + (warns.length ? ` (${warns.length} warning(s))` : ''));
