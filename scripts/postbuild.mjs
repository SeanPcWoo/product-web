/**
 * next build 之后执行：
 *  1. 为旧站（VitePress）URL 生成跳转页，保证收藏夹和外部链接不失效：
 *       /products/<path>        → /docs/<path>/
 *       /products/<path>.html   → /docs/<path>/
 *       /changelog.html         → /changelog/
 *  2. 复制 docs/public/versions.json 到站点根目录 /versions.json（兼容旧的读取方式）
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
const contentDir = path.join(root, 'content/docs');

if (!fs.existsSync(out)) {
  console.error('[postbuild] out/ 不存在，请先执行 next build');
  process.exit(1);
}

const page = (to) => `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<title>页面已迁移</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head><body>页面已迁移至 <a href="${to}">${to}</a></body></html>
`;

let created = 0;
function write(rel, to) {
  const file = path.join(out, rel);
  if (fs.existsSync(file)) return; // 不覆盖真实页面
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(to));
  created++;
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith('.mdx') ? [p] : [];
  });
}

// 1. 文档页：路径与旧站 docs/products/** 一一对应（仅旧站已有的分区）
const LEGACY_SECTIONS = ['nic-driver', 'network-products', 'protocols', 'tools', 'dev-tools'];
for (const file of walk(contentDir)) {
  const rel = path.relative(contentDir, file).split(path.sep).join('/').replace(/\.mdx$/, '');
  if (!LEGACY_SECTIONS.includes(rel.split('/')[0])) continue;
  const isIndex = rel === 'index' || rel.endsWith('/index');
  const slug = isIndex ? rel.replace(/\/?index$/, '') : rel;
  const to = `/docs/${slug}/`;
  if (isIndex) {
    write(`products/${slug}/index.html`, to);
  } else {
    write(`products/${rel}.html`, to);
  }
}

// 旧站中未进入导航的页面，统一跳到产品中心
for (const rel of ['middleware/index', 'middleware/getting-started', 'middleware/changelog',
  'network-stack/index', 'network-stack/getting-started', 'network-stack/changelog']) {
  write(`products/${rel}.html`, '/products/');
}

write('changelog.html', '/changelog/');

// 2. versions.json
fs.copyFileSync(path.join(root, 'docs/public/versions.json'), path.join(out, 'versions.json'));

console.log(`[postbuild] 生成 ${created} 个旧链接跳转页，已复制 versions.json`);
