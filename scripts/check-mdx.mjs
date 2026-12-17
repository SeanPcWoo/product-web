#!/usr/bin/env node
/**
 * Validate the docs content without running Next.js.
 *
 *   1. compiles every content/docs/**\/*.mdx with @mdx-js/mdx + remark-gfm (frontmatter stripped,
 *      line numbers kept) and checks the frontmatter has a `title`;
 *   2. reports JSX components that are neither default Fumadocs MDX components nor imported;
 *   3. checks every page referenced in content/docs/**\/meta.json exists, or is a Vue-heavy page
 *      of the old VitePress site that is still being migrated ("pending");
 *   4. reports pages that no meta.json references (they would end up outside the sidebar tree)
 *      and pages referenced twice;
 *   5. checks internal `/docs/...` links point to an existing (or pending) page.
 *
 * Usage
 *   node scripts/check-mdx.mjs [--src <vitepress docs dir>] [--docs <dir>] [--strict] [--fumadocs] [files...]
 *
 *   --src     VitePress `docs/` directory used to recognise pending Vue-heavy pages
 *             (default: ../product-web/docs next to this project)
 *   --docs    content directory to check (default: content/docs)
 *   --strict  also fail on pending pages, orphans and broken links (default: only compile errors,
 *             bad frontmatter, unknown components and missing meta.json references fail)
 *   --fumadocs  compile with Fumadocs' default remark/rehype preset (remark-heading, code tabs,
 *             structure, Shiki rehype-code, toc) instead of plain remark-gfm: slower, closer to the
 *             real build (catches e.g. unknown code-block languages)
 *   files     optional subset of .mdx files to compile (meta.json checks always run on everything)
 *
 * Exit code 1 when a failing check is found.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let docsDir = path.join(projectRoot, 'content/docs');
const VUE_RE = /<script|<style/;

const args = process.argv.slice(2);
let srcDocs = path.resolve(projectRoot, '../product-web/docs');
let strict = false;
let fumadocsPreset = false;
const only = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--src') srcDocs = path.resolve(args[++i]);
  else if (args[i] === '--docs') docsDir = path.resolve(args[++i]);
  else if (args[i] === '--strict') strict = true;
  else if (args[i] === '--fumadocs') fumadocsPreset = true;
  else only.push(path.resolve(args[i]));
}

const rel = (p) => path.relative(projectRoot, p).split(path.sep).join('/');
const counts = { fail: 0, warn: 0 };
const fail = (msg) => {
  counts.fail++;
  console.log(`  ✗ ${msg}`);
};
const warn = (msg) => {
  counts.warn++;
  console.log(`  ! ${msg}`);
};

function walk(dir, filter) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, filter));
    else if (filter(e.name)) out.push(p);
  }
  return out.sort();
}

// ---------------------------------------------------------------------------------------------
// Known components: default export of fumadocs-ui/mdx (+ HTML elements are lowercase)

function defaultComponentNames() {
  const names = new Set(['Callout', 'Card', 'Cards', 'CodeBlockTab', 'CodeBlockTabs', 'CodeBlockTabsList', 'CodeBlockTabsTrigger']);
  try {
    const src = fs.readFileSync(path.join(projectRoot, 'node_modules/fumadocs-ui/dist/mdx.js'), 'utf8');
    const body = src.match(/const defaultMdxComponents = \{([\s\S]*?)\n\};/)?.[1] ?? '';
    for (const m of body.matchAll(/^\t([A-Z]\w*)\b/gm)) names.add(m[1]);
  } catch {
    // fall back to the static list
  }
  return names;
}
const knownComponents = defaultComponentNames();
// 同时认可 components/docs/index.ts 中 docsComponents 注册的自定义组件
{
  const reg = fs.readFileSync(path.join(projectRoot, 'components/docs/index.ts'), 'utf8');
  const block = reg.match(/docsComponents\s*=\s*\{([\s\S]*?)\}/);
  if (block) for (const m of block[1].matchAll(/([A-Z][A-Za-z0-9]*)/g)) knownComponents.add(m[1]);
}

let parseYaml;
try {
  parseYaml = (await import('yaml')).parse;
} catch {
  try {
    parseYaml = (await import('js-yaml')).load;
  } catch {
    parseYaml = (s) => Object.fromEntries(
      s.split('\n').map((l) => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^"(.*)"$/, '$1')]),
    );
  }
}

// ---------------------------------------------------------------------------------------------
// 1 + 2. compile

const allMdx = walk(docsDir, (n) => n.endsWith('.mdx') || n.endsWith('.md'));
const toCompile = only.length ? allMdx.filter((f) => only.includes(f)) : allMdx;

function collectJsx() {
  const found = new Set();
  const imported = new Set();
  return {
    found,
    imported,
    plugin: () => (tree) => {
      const visit = (node) => {
        if ((node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') && node.name && /^[A-Z]/.test(node.name)) {
          found.add(node.name.split('.')[0]);
        }
        if (node.type === 'mdxjsEsm') {
          for (const m of node.value.matchAll(/import\s*\{([^}]*)\}|import\s+(\w+)/g)) {
            (m[1] ?? m[2]).split(',').map((s) => s.trim().split(/\s+as\s+/).pop()).filter(Boolean).forEach((n) => imported.add(n));
          }
        }
        node.children?.forEach(visit);
      };
      visit(tree);
    },
  };
}

/** same plugin list as fumadocs-mdx `applyMdxPreset()` (minus remark-image, no images here) */
async function mdxOptions(extraRemark) {
  if (!fumadocsPreset) return { remarkPlugins: [remarkGfm, extraRemark], development: false };
  const p = await import('fumadocs-core/mdx-plugins');
  return {
    development: false,
    remarkPlugins: [
      p.remarkShow,
      p.remarkGfm,
      [p.remarkHeading, { generateToc: false }],
      p.remarkCodeTab,
      p.remarkNpm,
      extraRemark,
      [p.remarkStructure, { exportAs: 'structuredData' }],
    ].filter(Boolean),
    rehypePlugins: [[p.rehypeCode, { tokens: 'html' }], p.rehypeToc, p.rehypeHeading],
  };
}

console.log(`Compiling ${toCompile.length} MDX file(s)${fumadocsPreset ? ' with the Fumadocs preset' : ''}…`);
let compiled = 0;
for (const file of toCompile) {
  const raw = fs.readFileSync(file, 'utf8');
  const problems = [];
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  let body = raw;
  if (!fm) problems.push('missing frontmatter');
  else {
    body = '\n'.repeat(fm[0].split('\n').length - 1) + raw.slice(fm[0].length);
    try {
      const data = parseYaml(fm[1]) ?? {};
      if (typeof data.title !== 'string' || !data.title.trim()) problems.push('frontmatter has no `title`');
      if (data.description !== undefined && typeof data.description !== 'string') problems.push('`description` is not a string');
    } catch (e) {
      problems.push(`invalid frontmatter YAML: ${e.message.split('\n')[0]}`);
    }
  }
  const jsx = collectJsx();
  try {
    await compile({ value: body, path: file }, await mdxOptions(jsx.plugin));
  } catch (e) {
    const where = e.line ? `:${e.line}:${e.column ?? 0}` : '';
    problems.push(`compile error${where} ${e.reason ?? e.message}`);
  }
  for (const name of jsx.found) {
    if (!knownComponents.has(name) && !jsx.imported.has(name)) problems.push(`unknown component <${name}> (not in fumadocs-ui/mdx defaults, not imported)`);
  }
  if (problems.length) {
    console.log(`✗ ${rel(file)}`);
    problems.forEach(fail);
  } else compiled++;
}
console.log(`${compiled}/${toCompile.length} compiled cleanly\n`);

// ---------------------------------------------------------------------------------------------
// pending pages (Vue-heavy pages of the old site) and helpers

const pending = new Set(); // page paths relative to content/docs, without extension
const productsDir = path.join(srcDocs, 'products');
for (const file of walk(productsDir, (n) => n.endsWith('.md'))) {
  if (VUE_RE.test(fs.readFileSync(file, 'utf8'))) pending.add(path.relative(productsDir, file).split(path.sep).join('/').replace(/\.md$/, ''));
}
if (!fs.existsSync(productsDir)) console.log(`(VitePress source not found at ${srcDocs}; pending pages cannot be recognised)\n`);

const pageExists = (p) => ['.mdx', '.md'].some((ext) => fs.existsSync(path.join(docsDir, p + ext)));
const folderExists = (p) => fs.existsSync(path.join(docsDir, p)) && fs.statSync(path.join(docsDir, p)).isDirectory();

// ---------------------------------------------------------------------------------------------
// 3 + 4. meta.json references, orphans, duplicates

console.log('Checking meta.json files…');
const referencedBy = new Map(); // page path -> [meta files]
const metaFiles = walk(docsDir, (n) => n === 'meta.json');
const rest = []; // folders whose meta uses "..." (or that have no meta)
let missing = 0;
let pendingRefs = 0;

for (const metaFile of metaFiles) {
  const dir = path.relative(docsDir, path.dirname(metaFile)).split(path.sep).join('/');
  const join = (name) => (dir ? `${dir}/${name}` : name).replace(/^\.\//, '').replace(/\/$/, '');
  let meta;
  try {
    meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
  } catch (e) {
    console.log(`✗ ${rel(metaFile)}`);
    fail(`invalid JSON: ${e.message}`);
    continue;
  }
  const out = [];
  if (!meta.pages || meta.pages.includes('...') || meta.pages.includes('z...a')) rest.push(dir);
  for (const item of meta.pages ?? []) {
    if (item === '...' || item === 'z...a' || /^---/.test(item) || /^(external:)?(\[[^\]]*\])?\[[^\]]+\]\([^)]+\)$/.test(item) || item.startsWith('!')) continue;
    const name = item.startsWith('...') ? item.slice(3) : item;
    const p = join(name);
    if (folderExists(p)) continue;
    if (pageExists(p)) {
      referencedBy.set(p, [...(referencedBy.get(p) ?? []), rel(metaFile)]);
    } else if (pending.has(p)) {
      pendingRefs++;
      referencedBy.set(p, [...(referencedBy.get(p) ?? []), rel(metaFile)]);
      out.push(`  … ${item} → pending (Vue-heavy page, not migrated yet)`);
    } else {
      missing++;
      out.push(`  ✗ ${item} → MISSING (no ${p}.mdx, not a pending page)`);
      counts.fail++;
    }
  }
  if (out.length) console.log(`${rel(metaFile)}\n${out.join('\n')}`);
}

// pages reached through "..." / folders without meta.json
for (const file of allMdx) {
  const p = path.relative(docsDir, file).split(path.sep).join('/').replace(/\.mdx?$/, '');
  const dir = path.posix.dirname(p) === '.' ? '' : path.posix.dirname(p);
  const hasMeta = fs.existsSync(path.join(docsDir, dir, 'meta.json'));
  if (!referencedBy.has(p) && (!hasMeta || rest.includes(dir))) referencedBy.set(p, ['(rest)']);
}

const orphans = allMdx
  .map((f) => path.relative(docsDir, f).split(path.sep).join('/').replace(/\.mdx?$/, ''))
  .filter((p) => !referencedBy.has(p));
for (const p of orphans) (strict ? fail : warn)(`orphan page (not in any meta.json, lands outside the sidebar): ${p}`);
for (const [p, refs] of referencedBy) if (refs.length > 1) fail(`page listed more than once: ${p} (${refs.join(', ')})`);
console.log(`${metaFiles.length} meta.json, ${missing} missing reference(s), ${pendingRefs} pending page(s)\n`);
if (strict) counts.fail += pendingRefs;

// ---------------------------------------------------------------------------------------------
// 5. internal links

console.log('Checking internal links…');
let linkCount = 0;
for (const file of allMdx) {
  const raw = fs.readFileSync(file, 'utf8').replace(/(^|\n)(`{3,}|~{3,})[\s\S]*?\n\2/g, '');
  for (const m of raw.matchAll(/\]\((\/[^)\s#?]*)[^)]*\)|href=["'](\/[^"'#?]*)/g)) {
    const url = m[1] ?? m[2];
    linkCount++;
    if (!url.startsWith('/docs')) continue; // e.g. /changelog lives outside the docs collection
    const p = url.replace(/^\/docs\/?/, '').replace(/\/$/, '');
    const ok = p === '' || pageExists(p) || pageExists(`${p}/index`) || folderExists(p);
    if (ok) continue;
    if (pending.has(p) || pending.has(`${p}/index`)) {
      if (strict) fail(`${rel(file)}: link to pending page ${url}`);
      continue;
    }
    (strict ? fail : warn)(`${rel(file)}: broken link ${url}`);
  }
}
console.log(`${linkCount} internal link(s) checked\n`);

console.log(counts.fail ? `FAILED: ${counts.fail} problem(s), ${counts.warn} warning(s)` : `OK (${counts.warn} warning(s))`);
process.exit(counts.fail ? 1 : 0);
