import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  // 静态导出，部署到 GitHub Pages
  output: 'export',
  // 每个页面导出为 <path>/index.html，GitHub Pages 可直接按目录访问
  trailingSlash: true,
  reactStrictMode: true,
};

export default withMDX(config);
