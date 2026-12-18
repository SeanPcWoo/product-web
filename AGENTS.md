# Fumadocs

This site is built with [Fumadocs](https://fumadocs.dev) on Next.js. The APIs and conventions of Fumadocs may differ from your training data, so check its docs for the task at hand:

- Writing pages: https://fumadocs.dev/docs/next/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/next/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/next/guides/customize-ui.md
- Changing the theme and colors: https://fumadocs.dev/docs/ui/theme.md
- Upgrading Fumadocs: https://fumadocs.dev/docs/next/upgrade.md
- Other tasks: https://fumadocs.dev/llms.txt lists every docs page.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## 内容维护（网络部）

修改网站内容时，优先改数据文件，页面会自动更新：

| 内容 | 文件 | 说明 |
|------|------|------|
| 产品线与组件 | `lib/data/products.ts` | 首页 Bento、`/products`、页脚 |
| 芯片适配 | `lib/data/chips.ts` | 首页统计数字与芯片矩阵 |
| 发布记录 | `lib/data/changelog.ts` | 首页「最新发布」与 `/changelog`，按日期倒序在顶部追加 |
| 研发路线图 | `lib/data/roadmap.ts` | `/roadmap` 与首页「研发进行时」，改完更新 `roadmapMeta.updated` |
| 内核网络更新记录 | `lib/data/os-changes.ts` | `/docs/os-network` 与首页「操作系统网络」磁贴；`items` 只写用户可感知的效果，实现细节写在 `href` 详情页 |
| 组件版本号 | `docs/public/versions.json` | 由 Jenkins（`scripts/update_version.py`）自动更新，路径不可改 |
| 文档 | `content/docs/<产品线>/*.mdx` | 侧边栏由同目录 `meta.json` 定义 |

改完后运行 `npm run check:docs`、`npx eslint app components lib`、`npm run build` 确认无误，推送 `main` 即自动部署到 https://net.wupengcheng.cn 。
