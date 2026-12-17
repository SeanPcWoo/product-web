# 翼辉网络部产品中心

南京翼辉信息网络技术部产品展示网站：https://net.wupengcheng.cn

技术栈：Next.js 16 + Fumadocs 17 + Tailwind CSS v4 + Magic UI，静态导出后由 GitHub Actions 部署到 GitHub Pages。

## 本地开发

```bash
npm install
npm run dev           # http://localhost:3000
npm run check:docs    # 检查 MDX 语法、侧边栏 meta.json、站内链接
npm run build         # 静态导出到 out/（含旧链接跳转页）
npx serve out         # 预览构建产物
```

推送到 `main` 后自动构建并发布（`.github/workflows/deploy.yml`）。

## 目录

| 路径 | 说明 |
|------|------|
| `app/(home)/` | 首页、产品中心 `/products`、更新日志 `/changelog` |
| `app/docs/` | 文档页面路由 |
| `content/docs/` | **文档内容**（MDX），侧边栏由各目录的 `meta.json` 定义 |
| `components/home/` | 首页与展示页组件 |
| `components/docs/` | 文档中可直接使用的组件（PlatformCard、BoardTabs、ChangelogEntry、VersionBadge…） |
| `components/ui/` | Magic UI 组件（`npx shadcn add https://magicui.design/r/<name>.json`） |
| `lib/data/` | 首页数据：芯片适配 `chips.ts`、产品线 `products.ts`、更新日志 `changelog.ts` |
| `docs/public/versions.json` | 组件版本号（Jenkins 自动更新，路径保持不变） |
| `scripts/` | `update_version.py`（Jenkins 用）、`postbuild.mjs`（旧链接跳转）、`check-mdx.mjs` |

## 写文档

- 新页面：在 `content/docs/<产品线>/` 下新建 `.mdx`，frontmatter 写 `title`（即侧边栏名称），再加到所在目录的 `meta.json` 的 `pages` 中。
- 提示框用 `<Callout type="info|warn|error">`，不再使用 VitePress 的 `::: tip`。
- MDX 中 `{`、`}`、`<` 在正文里需要转义；代码块内不受影响。
- 提交前运行 `npm run check:docs`。

## 数据维护

首页统计数字、芯片矩阵、产品卡片、「最新动态」和 `/changelog` 都由 `lib/data/` 计算生成：

- 新增适配芯片 → `lib/data/chips.ts`
- 新增发布记录 → `lib/data/changelog.ts` 顶部追加一条
- 版本号 → `docs/public/versions.json`（通常由 Jenkins 自动更新）

## URL 变化

旧站 `/products/<x>` 的文档已迁移到 `/docs/<x>/`。构建时 `scripts/postbuild.mjs` 会为所有旧地址生成跳转页，收藏夹和外部链接不会失效。
