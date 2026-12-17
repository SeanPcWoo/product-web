import Link from 'next/link';
import { ArrowRight, Flag } from 'lucide-react';
import { BlurFade } from '@/components/ui/blur-fade';
import { StatusSwatch } from '@/components/roadmap/status';
import { formatMonth, nextMilestone, roadmapItems, roadmapStats, statusMeta } from '@/lib/data/roadmap';
import { productLines } from '@/lib/data/products';
import { SectionHeading } from './section-heading';

const lineTitle = Object.fromEntries(productLines.map((p) => [p.id, p.title]));

export function RoadmapTeaser() {
  const doing = roadmapItems.filter((i) => i.status === 'in-progress').slice(0, 3);
  const next = roadmapItems.filter((i) => i.status === 'planned' || i.status === 'exploring').slice(0, 5);

  return (
    <section className="relative border-t border-fd-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading
            align="left"
            className="mb-8"
            eyebrow="In Progress"
            title="研发进行时"
            desc="正在做什么、接下来准备做什么、大概什么时候交付，提前同步给各部门，方便安排项目依赖。"
          />
          <div className="grid grid-cols-3 gap-3">
            {(['in-progress', 'planned', 'exploring'] as const).map((s) => (
              <div key={s} className="rounded-xl border border-fd-border bg-fd-card/60 p-4">
                <div className="text-2xl font-black tabular-nums">
                  {s === 'in-progress' ? roadmapStats.inProgress : s === 'planned' ? roadmapStats.planned : roadmapStats.exploring}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs text-fd-muted-foreground">
                  <StatusSwatch status={s} className="h-2 w-3" />
                  {statusMeta[s].label}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/roadmap" className="inline-flex items-center gap-2 text-brand underline-offset-4 hover:underline">
              查看完整路线图 <ArrowRight className="size-4" />
            </Link>
            <Link href="/docs/nic-driver/feedback" className="text-fd-muted-foreground underline-offset-4 hover:text-fd-foreground hover:underline">
              提交需求
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          {doing.map((it, i) => {
            const nm = nextMilestone(it);
            return (
              <BlurFade key={it.id} inView delay={i * 0.08}>
                <Link
                  href="/roadmap"
                  className="block rounded-xl border border-fd-border bg-fd-card/60 p-5 transition hover:border-brand/40 hover:bg-fd-card"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-fd-muted-foreground">
                    <StatusSwatch status={it.status} />
                    <span>{statusMeta[it.status].label}</span>
                    <span className="rounded bg-fd-muted px-1.5 py-0.5">{lineTitle[it.line]}</span>
                    <span className="ml-auto font-mono">计划 {formatMonth(it.end)} 完成</span>
                  </div>
                  <div className="mt-2 font-semibold">{it.title}</div>
                  <p className="mt-1 text-sm text-fd-muted-foreground">{it.summary}</p>
                  {it.progress != null && (
                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-fd-muted">
                        <div className="h-full rounded-full bg-rm-progress" style={{ width: `${it.progress}%` }} />
                      </div>
                      <span className="font-mono text-xs tabular-nums">{it.progress}%</span>
                    </div>
                  )}
                  {nm && (
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-fd-muted-foreground">
                      <Flag className="size-3.5 text-fd-foreground" /> 下一步：
                      <span className="font-mono">{formatMonth(nm.date)}</span>
                      <span className="text-fd-foreground">{nm.label}</span>
                    </div>
                  )}
                </Link>
              </BlurFade>
            );
          })}

          <BlurFade inView delay={0.25}>
            <div className="rounded-xl border border-dashed border-fd-border p-5">
              <div className="mb-3 text-sm font-semibold">接下来</div>
              <ul className="space-y-2">
                {next.map((it) => (
                  <li key={it.id} className="flex items-center gap-2.5 text-sm">
                    <StatusSwatch status={it.status} />
                    <span className="truncate">{it.title}</span>
                    <span className="ml-auto shrink-0 font-mono text-xs text-fd-muted-foreground">
                      {formatMonth(it.start)} → {formatMonth(it.end)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
