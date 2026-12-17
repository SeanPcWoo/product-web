'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Circle, Flag } from 'lucide-react';
import {
  formatMonth,
  monthIndex,
  nextMilestone,
  roadmapItems,
  roadmapMeta,
  statusMeta,
  type RoadmapItem,
  type RoadmapStatus,
} from '@/lib/data/roadmap';
import { productLines } from '@/lib/data/products';
import type { LineId } from '@/lib/data/changelog';
import { cn } from '@/lib/utils';
import { barStyle, StatusSwatch } from './status';

const lineTitle = Object.fromEntries(productLines.map((p) => [p.id, p.title])) as Record<LineId, string>;
const statusOrder: RoadmapStatus[] = ['in-progress', 'planned', 'exploring', 'done'];

/** 'YYYY-MM-DD' → 带小数的月序号（用于「今天」竖线） */
function dayToMonthPos(date: Date) {
  const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return date.getFullYear() * 12 + date.getMonth() + (date.getDate() - 1) / days;
}

/* ───────────────────────── 甘特图 ───────────────────────── */

function Gantt({ items, today }: { items: RoadmapItem[]; today: Date }) {
  const [hover, setHover] = useState<string | null>(null);

  // 时间范围：覆盖全部条目与今天，按季度对齐
  const todayPos = dayToMonthPos(today);
  const all = roadmapItems; // 用全量数据确定范围，筛选时坐标轴保持不变
  const minM = Math.min(...all.map((i) => monthIndex(i.start)), Math.floor(todayPos));
  const maxM = Math.max(...all.map((i) => monthIndex(i.end)), Math.floor(todayPos));
  const start = minM - (minM % 3);
  const end = maxM + (2 - (maxM % 3));
  const total = end - start + 1;
  const pct = (m: number) => ((m - start) / total) * 100;

  const quarters = [];
  for (let m = start; m <= end; m += 3) {
    quarters.push({ m, label: `${Math.floor(m / 12)} Q${Math.floor((m % 12) / 3) + 1}`, yearStart: m % 12 === 0 });
  }

  const groups = productLines
    .map((p) => ({ line: p, items: items.filter((i) => i.line === p.id) }))
    .filter((g) => g.items.length > 0);

  const LABEL_W = 236;

  return (
    <div className="overflow-x-auto rounded-2xl border border-fd-border bg-fd-card/60">
      <div className="relative min-w-[920px]">
        {/* 表头：季度 */}
        <div className="flex border-b border-fd-border">
          <div
            className="sticky left-0 z-20 shrink-0 border-r border-fd-border bg-fd-card px-4 py-2.5 text-xs font-semibold text-fd-muted-foreground"
            style={{ width: LABEL_W }}
          >
            工作项
          </div>
          <div className="relative mr-[84px] flex flex-1">
            {quarters.map((q) => (
              <div
                key={q.m}
                className={cn(
                  'flex-1 border-l px-2 py-2.5 font-mono text-[11px] text-fd-muted-foreground',
                  q.yearStart ? 'border-fd-foreground/20' : 'border-fd-border',
                )}
              >
                {q.label}
              </div>
            ))}
          </div>
        </div>

        {/* 行 */}
        <div className="relative">
          {/* 背景：季度竖线 + 今天 */}
          <div className="pointer-events-none absolute inset-y-0 right-[84px]" style={{ left: LABEL_W }}>
            {quarters.map((q) => (
              <div
                key={q.m}
                className={cn('absolute inset-y-0 border-l', q.yearStart ? 'border-fd-foreground/15' : 'border-fd-border/70')}
                style={{ left: `${pct(q.m)}%` }}
              />
            ))}
            <div className="absolute inset-y-0 z-10 border-l-2 border-fd-foreground/70" style={{ left: `${pct(todayPos)}%` }}>
              <span className="absolute -top-px left-1 rounded-b bg-fd-foreground px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-fd-background">
                今天 {today.getMonth() + 1}/{today.getDate()}
              </span>
            </div>
          </div>

          {groups.map((g) => (
            <div key={g.line.id}>
              <div className="flex border-b border-fd-border bg-fd-muted/40">
                <div
                  className="sticky left-0 z-20 shrink-0 bg-fd-muted px-4 py-1.5 text-[11px] font-semibold tracking-wide text-fd-muted-foreground"
                  style={{ width: LABEL_W }}
                >
                  {g.line.title}
                </div>
                <div className="flex-1" />
              </div>
              {g.items.map((it) => {
                const s = monthIndex(it.start);
                const e = monthIndex(it.end);
                const left = pct(s);
                const width = ((e - s + 1) / total) * 100;
                const active = hover === it.id;
                return (
                  <div
                    key={it.id}
                    className={cn('group relative flex border-b border-fd-border/70 transition-colors', active && 'z-30 bg-fd-accent/40')}
                    onMouseEnter={() => setHover(it.id)}
                    onMouseLeave={() => setHover(null)}
                  >
                    <Link
                      href={it.href ?? '/roadmap'}
                      onFocus={() => setHover(it.id)}
                      onBlur={() => setHover(null)}
                      className="sticky left-0 z-20 flex shrink-0 items-center gap-2 border-r border-fd-border bg-fd-card px-4 py-3 text-[13px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
                      style={{ width: LABEL_W }}
                    >
                      <StatusSwatch status={it.status} />
                      <span className="truncate">{it.title}</span>
                    </Link>
                    <div className="relative mr-[84px] flex-1">
                      {/* 条形 */}
                      <div
                        className={cn('absolute top-1/2 h-[22px] -translate-y-1/2 overflow-hidden rounded-[4px]', barStyle[it.status])}
                        style={{ left: `${left}%`, width: `${width}%` }}
                      >
                        {it.status === 'in-progress' && it.progress != null && (
                          <motion.div
                            className="h-full rounded-[3px] bg-rm-progress"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${it.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                          />
                        )}
                      </div>
                      {/* 里程碑 */}
                      {it.milestones?.map((m) => (
                        <span
                          key={m.date + m.label}
                          title={`${formatMonth(m.date)} ${m.label}`}
                          className={cn(
                            'absolute top-1/2 z-10 size-[9px] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] ring-2 ring-fd-card',
                            m.done ? 'bg-fd-foreground' : 'border-[1.5px] border-fd-foreground bg-fd-card',
                          )}
                          style={{ left: `${pct(monthIndex(m.date) + 0.5)}%` }}
                        />
                      ))}
                      {/* 结束月份标签 */}
                      <span
                        className="absolute top-1/2 -translate-y-1/2 pl-2 font-mono text-[10.5px] whitespace-nowrap text-fd-muted-foreground"
                        style={{ left: `${left + width}%` }}
                      >
                        {it.status === 'in-progress' && it.progress != null ? `${it.progress}% · ` : ''}
                        {formatMonth(it.end)}
                      </span>

                      {/* 悬停提示 */}
                      {active && (
                        <div
                          role="tooltip"
                          className="absolute top-full z-30 mt-1 w-72 rounded-xl border border-fd-border bg-fd-popover p-3.5 text-xs shadow-xl"
                          style={{ left: `min(${left}%, calc(100% - 18rem))` }}
                        >
                          <div className="flex items-center gap-2 font-semibold text-fd-foreground">
                            <StatusSwatch status={it.status} />
                            {statusMeta[it.status].label}
                            <span className="ml-auto font-mono font-normal text-fd-muted-foreground">
                              {formatMonth(it.start)} → {formatMonth(it.end)}
                            </span>
                          </div>
                          <div className="mt-2 text-sm font-semibold">{it.title}</div>
                          <p className="mt-1 leading-relaxed text-fd-muted-foreground">{it.summary}</p>
                          {it.milestones && (
                            <ul className="mt-2 space-y-1">
                              {it.milestones.map((m) => (
                                <li key={m.date + m.label} className="flex items-center gap-1.5">
                                  {m.done ? (
                                    <CheckCircle2 className="size-3.5 text-fd-foreground" />
                                  ) : (
                                    <Circle className="size-3.5 text-fd-muted-foreground" />
                                  )}
                                  <span className="font-mono text-fd-muted-foreground">{formatMonth(m.date)}</span>
                                  <span className={m.done ? 'text-fd-muted-foreground line-through' : ''}>{m.label}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── 看板卡片（即文字版视图） ───────────────────────── */

function ItemCard({ it }: { it: RoadmapItem }) {
  const next = nextMilestone(it);
  return (
    <div className="flex flex-col rounded-xl border border-fd-border bg-fd-card/70 p-4">
      <div className="flex items-center justify-between gap-2 text-[11px] text-fd-muted-foreground">
        <span className="rounded bg-fd-muted px-1.5 py-0.5">{lineTitle[it.line]}</span>
        <span className="font-mono">
          {formatMonth(it.start)} → {formatMonth(it.end)}
        </span>
      </div>
      <h3 className="mt-2.5 font-semibold leading-snug">{it.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">{it.summary}</p>
      {it.value && (
        <p className="mt-2 rounded-lg bg-fd-muted/60 px-2.5 py-1.5 text-xs leading-relaxed">
          <span className="font-semibold">交付后：</span>
          {it.value}
        </p>
      )}
      {it.status === 'in-progress' && it.progress != null && (
        <div className="mt-3">
          <div className="flex justify-between text-[11px] text-fd-muted-foreground">
            <span>进度</span>
            <span className="font-mono text-fd-foreground">{it.progress}%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-fd-muted">
            <motion.div
              className="h-full rounded-full bg-rm-progress"
              initial={{ width: 0 }}
              whileInView={{ width: `${it.progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      )}
      {it.milestones && (
        <ul className="mt-3 space-y-1 text-xs">
          {it.milestones.map((m) => (
            <li key={m.date + m.label} className="flex items-center gap-1.5">
              {m.done ? (
                <CheckCircle2 className="size-3.5 shrink-0 text-fd-foreground" />
              ) : m === next ? (
                <Flag className="size-3.5 shrink-0 text-fd-foreground" />
              ) : (
                <Circle className="size-3.5 shrink-0 text-fd-muted-foreground" />
              )}
              <span className="font-mono text-fd-muted-foreground">{formatMonth(m.date)}</span>
              <span className={cn(m.done && 'text-fd-muted-foreground line-through', m === next && 'font-semibold')}>{m.label}</span>
            </li>
          ))}
        </ul>
      )}
      {it.href && (
        <Link href={it.href} className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-fd-primary hover:underline">
          相关文档 <ArrowUpRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
}

/* ───────────────────────── 页面主体 ───────────────────────── */

export function RoadmapView() {
  const [line, setLine] = useState<'all' | LineId>('all');
  // 「今天」在浏览器端取当前日期；预渲染时使用数据更新日期，避免水合不一致
  const [today, setToday] = useState(() => new Date(`${roadmapMeta.updated}T00:00:00`));
  useEffect(() => {
    const t = setTimeout(() => setToday(new Date()), 0);
    return () => clearTimeout(t);
  }, []);

  const items = useMemo(() => roadmapItems.filter((i) => line === 'all' || i.line === line), [line]);
  const lines = productLines.filter((p) => roadmapItems.some((i) => i.line === p.id));
  const statuses = statusOrder.filter((s) => roadmapItems.some((i) => i.status === s));

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24">
      {/* 筛选 + 图例：一行，位于图表上方 */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-fd-border bg-fd-card/60 p-1.5">
          {[{ id: 'all' as const, title: '全部' }, ...lines].map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLine(l.id)}
              className={cn(
                'relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors',
                line === l.id ? 'text-fd-foreground' : 'text-fd-muted-foreground hover:text-fd-foreground',
              )}
            >
              {line === l.id && <motion.span layoutId="rm-line" className="absolute inset-0 rounded-lg border border-brand/30 bg-brand/15" />}
              <span className="relative">
                {l.title}
                <span className="ml-1.5 font-mono text-[11px] opacity-60">
                  {roadmapItems.filter((i) => l.id === 'all' || i.line === l.id).length}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-fd-muted-foreground">
          {statuses.map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5">
              <StatusSwatch status={s} /> {statusMeta[s].label}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rotate-45 rounded-[1px] bg-fd-foreground" /> 已达成里程碑
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rotate-45 rounded-[1px] border border-fd-foreground" /> 计划里程碑
          </span>
        </div>
      </div>

      <Gantt items={items} today={today} />
      <p className="mt-3 text-xs text-fd-muted-foreground">
        悬停查看详情，点击工作项名称进入相关文档。{roadmapMeta.note}
      </p>

      {/* 看板 */}
      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {statuses
          .filter((s) => s !== 'done')
          .map((s) => {
            const col = items.filter((i) => i.status === s);
            return (
              <section key={s}>
                <div className="mb-3 flex items-center gap-2">
                  <StatusSwatch status={s} />
                  <h2 className="font-semibold">{statusMeta[s].label}</h2>
                  <span className="font-mono text-sm text-fd-muted-foreground">{col.length}</span>
                  <span className="ml-auto text-xs text-fd-muted-foreground">{statusMeta[s].desc}</span>
                </div>
                <div className="space-y-3">
                  {col.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-fd-border p-6 text-center text-sm text-fd-muted-foreground">暂无</div>
                  ) : (
                    col.map((it) => <ItemCard key={it.id} it={it} />)
                  )}
                </div>
              </section>
            );
          })}
      </div>
    </div>
  );
}
