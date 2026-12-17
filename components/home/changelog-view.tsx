'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarDays, GitCommitHorizontal, Package, Sparkles } from 'lucide-react';
import { NumberTicker } from '@/components/ui/number-ticker';
import { FlickeringGrid } from '@/components/ui/flickering-grid';
import { releases, releaseStats, releaseTypeMeta, type LineId } from '@/lib/data/changelog';
import { productLines } from '@/lib/data/products';
import { cn } from '@/lib/utils';

function renderInline(text: string) {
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

const lineFilters: { id: 'all' | LineId; label: string }[] = [
  { id: 'all', label: '全部' },
  ...productLines
    .filter((p) => releases.some((r) => r.line === p.id))
    .map((p) => ({ id: p.id, label: p.title })),
];

export function ChangelogView() {
  const [line, setLine] = useState<'all' | LineId>('all');
  const list = useMemo(() => releases.filter((r) => line === 'all' || r.line === line), [line]);
  const years = [...new Set(list.map((r) => r.date.slice(0, 4)))].sort().reverse();

  const stats = [
    { icon: GitCommitHorizontal, label: '总发布数', value: releaseStats.total },
    { icon: Sparkles, label: '功能 / 重构', value: releaseStats.features },
    { icon: Package, label: '缺陷修复', value: releaseStats.fixes },
  ];

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden border-b border-fd-border">
        <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_80%_at_50%_0%,black,transparent)]">
          <FlickeringGrid className="size-full" squareSize={3} gridGap={7} color="rgb(139, 92, 246)" maxOpacity={0.25} flickerChance={0.1} />
        </div>
        <div className="mx-auto max-w-4xl px-6 pt-20 pb-12 text-center">
          <span className="font-mono text-[11px] tracking-[0.25em] text-brand uppercase">Release History</span>
          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">全局更新日志</h1>
          <p className="mt-3 text-fd-muted-foreground">所有产品版本按时间倒序汇总，与首页「最新动态」共用同一份数据。</p>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-fd-border bg-fd-card/70 p-4 backdrop-blur">
                <s.icon className="mx-auto size-4 text-brand" />
                <NumberTicker value={s.value} className="mt-2 text-3xl font-black tabular-nums" />
                <div className="text-xs text-fd-muted-foreground">{s.label}</div>
              </div>
            ))}
            <div className="rounded-2xl border border-fd-border bg-fd-card/70 p-4 backdrop-blur">
              <CalendarDays className="mx-auto size-4 text-brand" />
              <div className="mt-2 font-mono text-lg leading-9 font-bold">{releaseStats.latest}</div>
              <div className="text-xs text-fd-muted-foreground">最近更新</div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-fd-border bg-fd-card/60 p-1.5">
            {lineFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLine(f.id)}
                className={cn(
                  'relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors',
                  line === f.id ? 'text-fd-foreground' : 'text-fd-muted-foreground hover:text-fd-foreground',
                )}
              >
                {line === f.id && (
                  <motion.span layoutId="line-pill" className="absolute inset-0 rounded-lg border border-brand/30 bg-brand/15" />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-4 text-xs text-fd-muted-foreground">
            {Object.values(releaseTypeMeta).map((m) => (
              <span key={m.label} className="inline-flex items-center gap-1.5">
                <span className={cn('size-2 rounded-full', m.dot)} /> {m.label}
              </span>
            ))}
          </div>
        </div>

        {years.map((year) => (
          <div key={year} className="relative mb-12 grid gap-6 md:grid-cols-[90px_1fr]">
            <div className="md:sticky md:top-24 md:self-start">
              <span className="bg-gradient-to-b from-fd-foreground to-fd-foreground/40 bg-clip-text font-mono text-3xl font-black text-transparent">
                {year}
              </span>
            </div>
            <ol className="relative space-y-4 border-l border-fd-border pl-7">
              <AnimatePresence mode="popLayout">
                {list
                  .filter((r) => r.date.startsWith(year))
                  .map((r) => {
                    const meta = releaseTypeMeta[r.type];
                    return (
                      <motion.li
                        key={r.pkg + r.version + r.date}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.25 }}
                        className="relative"
                      >
                        <span className={cn('absolute top-6 -left-[33px] size-2.5 rounded-full ring-4 ring-fd-background', meta.dot)} />
                        <Link
                          href={r.href}
                          className="block rounded-xl border border-fd-border bg-fd-card/60 p-5 transition hover:border-brand/40 hover:bg-fd-card hover:shadow-[0_10px_40px_-20px] hover:shadow-brand/60"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs text-fd-muted-foreground">{r.product}</span>
                            <span className="font-semibold">{r.pkg}</span>
                            <code className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-xs text-fd-muted-foreground">{r.version}</code>
                            <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-medium ring-1', meta.pill)}>{r.label}</span>
                            <span className="ml-auto font-mono text-xs text-fd-muted-foreground">{r.date}</span>
                          </div>
                          <ul className="mt-3 space-y-1 text-sm text-fd-muted-foreground">
                            {r.items.map((it) => (
                              <li key={it} className="flex gap-2">
                                <span className="mt-2 size-1 shrink-0 rounded-full bg-fd-muted-foreground/60" />
                                <span>{renderInline(it)}</span>
                              </li>
                            ))}
                          </ul>
                        </Link>
                      </motion.li>
                    );
                  })}
              </AnimatePresence>
            </ol>
          </div>
        ))}
      </div>
    </main>
  );
}
