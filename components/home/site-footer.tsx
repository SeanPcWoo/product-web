import Link from 'next/link';
import { productLines } from '@/lib/data/products';

export function SiteFooter() {
  return (
    <footer className="border-t border-fd-border bg-fd-card/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" className="size-6" /> 翼辉网络产品
          </div>
          <p className="mt-3 max-w-sm text-sm text-fd-muted-foreground">南京翼辉信息 · 网络技术部。面向 SylixOS 的网络驱动、协议、工具与网络产品。</p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">产品</div>
          <ul className="space-y-2 text-sm text-fd-muted-foreground">
            {productLines.map((p) => (
              <li key={p.id}><Link href={p.href} className="hover:text-fd-foreground">{p.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">资源</div>
          <ul className="space-y-2 text-sm text-fd-muted-foreground">
            <li><Link href="/products" className="hover:text-fd-foreground">产品中心</Link></li>
            <li><Link href="/roadmap" className="hover:text-fd-foreground">研发路线图</Link></li>
            <li><Link href="/changelog" className="hover:text-fd-foreground">更新日志</Link></li>
            <li><Link href="/docs/nic-driver/feedback" className="hover:text-fd-foreground">问题反馈</Link></li>
            <li><Link href="/docs/nic-driver/issue-tracker" className="hover:text-fd-foreground">问题追踪</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-fd-border py-5 text-center text-xs text-fd-muted-foreground">
        Copyright © {new Date().getFullYear()} 南京翼辉信息技术有限公司
      </div>
    </footer>
  );
}
