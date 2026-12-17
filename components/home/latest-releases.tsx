import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BlurFade } from '@/components/ui/blur-fade';
import { releases, releaseStats, releaseTypeMeta } from '@/lib/data/changelog';
import { cn } from '@/lib/utils';
import { SectionHeading } from './section-heading';

function renderInline(text: string) {
  // 将 `code` 渲染为行内代码
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') ? (
      <code key={i} className="rounded bg-fd-muted px-1 py-0.5 font-mono text-[0.85em]">
        {part.slice(1, -1)}
      </code>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function LatestReleases() {
  const latest = releases.slice(0, 4);
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <SectionHeading
          align="left"
          className="mb-8"
          eyebrow="Shipping"
          title="持续交付，稳定迭代"
          desc="每一次发布都经过测试验证并通过 Armory 分发。首页动态与更新日志共用同一份数据，发布后自动同步。"
        />
        <div className="grid grid-cols-3 gap-3">
          {[
            { v: releaseStats.total, l: '总发布' },
            { v: releaseStats.features, l: '功能 / 重构' },
            { v: releaseStats.fixes, l: '缺陷修复' },
          ].map((s) => (
            <div key={s.l} className="rounded-xl border border-fd-border bg-fd-card/60 p-4">
              <div className="text-2xl font-black tabular-nums">{s.v}</div>
              <div className="text-xs text-fd-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
        <Link
          href="/changelog"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline underline-offset-4"
        >
          查看全部更新日志 <ArrowRight className="size-4" />
        </Link>
      </div>

      <ol className="relative space-y-4 border-l border-fd-border pl-8">
        {latest.map((r, i) => {
          const meta = releaseTypeMeta[r.type];
          return (
            <BlurFade key={r.pkg + r.version} inView delay={i * 0.08}>
              <li className="relative">
                <span className={cn('absolute top-5 -left-[37px] size-2.5 rounded-full ring-4 ring-fd-background', meta.dot)} />
                <Link
                  href={r.href}
                  className="block rounded-xl border border-fd-border bg-fd-card/60 p-5 transition hover:border-brand/40 hover:bg-fd-card"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{r.pkg}</span>
                    <code className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-xs text-fd-muted-foreground">{r.version}</code>
                    <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-medium ring-1', meta.pill)}>{r.label}</span>
                    <span className="ml-auto font-mono text-xs text-fd-muted-foreground">{r.date}</span>
                  </div>
                  <ul className="mt-3 space-y-1 text-sm text-fd-muted-foreground">
                    {r.items.slice(0, 3).map((it) => (
                      <li key={it} className="flex gap-2">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-fd-muted-foreground/60" />
                        <span>{renderInline(it)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 text-xs text-fd-muted-foreground">{r.product}</div>
                </Link>
              </li>
            </BlurFade>
          );
        })}
      </ol>
    </section>
  );
}
