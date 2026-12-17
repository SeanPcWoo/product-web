'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Flag } from 'lucide-react';
import { archLabels, chips, chipStats, type Arch } from '@/lib/data/chips';
import { cn } from '@/lib/utils';
import { NumberTicker } from '@/components/ui/number-ticker';
import { SectionHeading } from './section-heading';

const filters: { id: 'all' | Arch; label: string }[] = [
  { id: 'all', label: '全部' },
  ...(Object.keys(archLabels) as Arch[]).map((a) => ({ id: a, label: archLabels[a] })),
];

export function ChipMatrix() {
  const [arch, setArch] = useState<'all' | Arch>('all');
  const [domesticOnly, setDomesticOnly] = useState(false);

  const list = useMemo(
    () => chips.filter((c) => (arch === 'all' || c.arch === arch) && (!domesticOnly || c.domestic)),
    [arch, domesticOnly],
  );

  const countOf = (id: 'all' | Arch) => chips.filter((c) => (id === 'all' || c.arch === id) && (!domesticOnly || c.domestic)).length;

  return (
    <section className="relative border-y border-fd-border bg-fd-card/20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(59,130,246,0.10),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="Silicon Coverage"
          title="芯片适配矩阵"
          desc="SoC 集成网卡（DesignWare GMAC）与 PCIe 独立网卡的适配情况，按架构筛选、悬停查看已适配板卡，点击进入对应文档。"
        />

        <div className="mb-8 flex flex-col items-center justify-between gap-5 md:flex-row">
          <div className="flex flex-wrap justify-center gap-1.5 rounded-xl border border-fd-border bg-fd-card/60 p-1.5 backdrop-blur">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setArch(f.id)}
                className={cn(
                  'relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors',
                  arch === f.id ? 'text-fd-foreground' : 'text-fd-muted-foreground hover:text-fd-foreground',
                )}
              >
                {arch === f.id && (
                  <motion.span
                    layoutId="arch-pill"
                    className="absolute inset-0 rounded-lg border border-brand/30 bg-brand/15"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative">
                  {f.label}
                  <span className="ml-1.5 font-mono text-[11px] opacity-60">{countOf(f.id)}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm select-none">
              <span
                className={cn(
                  'relative h-5 w-9 rounded-full border transition-colors',
                  domesticOnly ? 'border-rose-500/50 bg-rose-500/80' : 'border-fd-border bg-fd-muted',
                )}
              >
                <span
                  className={cn(
                    'absolute top-0.5 size-3.5 rounded-full bg-white shadow transition-all',
                    domesticOnly ? 'left-[18px]' : 'left-0.5',
                  )}
                />
              </span>
              <input type="checkbox" className="sr-only" checked={domesticOnly} onChange={(e) => setDomesticOnly(e.target.checked)} />
              仅看国产芯片
            </label>
            <div className="flex items-baseline gap-1.5">
              <NumberTicker value={chipStats.domestic} className="text-3xl font-black text-rose-500 tabular-nums" />
              <span className="text-sm text-fd-muted-foreground">/ {chipStats.total} 款国产</span>
            </div>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {list.map((c) => (
              <motion.div
                key={c.name + c.arch}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
              >
                <Link
                  href={c.href ?? '/docs/nic-driver'}
                  className="group relative flex h-full flex-col rounded-xl border border-fd-border bg-fd-card/70 p-3.5 transition hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-[0_8px_30px_-12px] hover:shadow-brand/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[13px] leading-tight font-bold break-all">{c.name}</span>
                    {c.domestic && <Flag className="mt-0.5 size-3 shrink-0 text-rose-500" aria-label="国产" />}
                  </div>
                  <div className="mt-1 truncate text-[11px] text-fd-muted-foreground">{c.vendor ?? '—'}</div>
                  <div className="mt-3 flex flex-wrap items-center gap-1">
                    <span className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground">{c.driver}</span>
                    <span className="rounded bg-brand/10 px-1.5 py-0.5 font-mono text-[10px] text-brand">{c.speed}</span>
                    <span
                      className={cn(
                        'ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-medium',
                        c.status === 'stable' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500',
                      )}
                    >
                      {c.status === 'stable' ? '稳定' : 'Beta'}
                    </span>
                  </div>
                  {c.boards && c.boards.length > 0 && (
                    <div className="pointer-events-none absolute inset-x-0 top-full z-20 mt-1.5 hidden rounded-lg border border-fd-border bg-fd-popover p-2.5 text-[11px] shadow-xl group-hover:block">
                      <div className="mb-1 font-semibold">已适配板卡 · {c.boards.length}</div>
                      <ul className="space-y-0.5 text-fd-muted-foreground">
                        {c.boards.map((b) => (
                          <li key={b}>· {b}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 text-center text-xs text-fd-muted-foreground">
          数据来源：<Link href="/docs/nic-driver/dw/platform-support" className="underline underline-offset-4 hover:text-fd-foreground">DW 支持架构与平台</Link>
          {' '}· 各 PCIe 网卡驱动文档
        </p>
      </div>
    </section>
  );
}
