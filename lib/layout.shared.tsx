import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';
import { appName } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 font-semibold">
          <Image src="/logo.svg" alt="" width={24} height={24} unoptimized />
          {appName}
        </span>
      ),
    },
    links: [
      { text: '产品', url: '/products', active: 'nested-url' },
      { text: '文档', url: '/docs/nic-driver', active: 'nested-url' },
      { text: '路线图', url: '/roadmap' },
      { text: '更新日志', url: '/changelog' },
    ],
  };
}
