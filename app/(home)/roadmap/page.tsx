import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CalendarClock, MessageSquarePlus } from 'lucide-react';
import { DotPattern } from '@/components/ui/dot-pattern';
import { BlurFade } from '@/components/ui/blur-fade';
import { RoadmapView } from '@/components/roadmap/roadmap-view';
import { StatusSwatch } from '@/components/roadmap/status';
import { roadmapMeta, roadmapStats, statusMeta } from '@/lib/data/roadmap';

export const metadata: Metadata = {
  title: '研发路线图',
  description: '网络技术部正在进行与计划中的研发工作及大致排期',
};

const stats = [
  { status: 'in-progress' as const, value: roadmapStats.inProgress },
  { status: 'planned' as const, value: roadmapStats.planned },
  { status: 'exploring' as const, value: roadmapStats.exploring },
];

export default function RoadmapPage() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden">
        <DotPattern className="[mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)] text-brand/30" />
        <div className="absolute -top-32 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-brand-3/15 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-12">
          <BlurFade>
            <span className="font-mono text-[11px] tracking-[0.25em] text-brand uppercase">Roadmap</span>
            <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">研发路线图</h1>
            <p className="mt-4 max-w-2xl text-fd-muted-foreground">
              我们正在做什么、接下来准备做什么、大致什么时候交付。帮助各部门提前了解网络能力的演进，合理安排项目依赖。
            </p>
          </BlurFade>
          <BlurFade delay={0.1}>
            <div className="mt-8 flex flex-wrap items-stretch gap-3">
              {stats.map((s) => (
                <div key={s.status} className="min-w-36 rounded-2xl border border-fd-border bg-fd-card/70 px-5 py-4 backdrop-blur">
                  <div className="flex items-center gap-2 text-xs text-fd-muted-foreground">
                    <StatusSwatch status={s.status} />
                    {statusMeta[s.status].label}
                  </div>
                  <div className="mt-1 text-3xl font-black tabular-nums">{s.value}</div>
                </div>
              ))}
              <div className="flex min-w-48 flex-col justify-center rounded-2xl border border-fd-border bg-fd-card/70 px-5 py-4 backdrop-blur">
                <div className="flex items-center gap-2 text-xs text-fd-muted-foreground">
                  <CalendarClock className="size-3.5" /> 最后更新
                </div>
                <div className="mt-1 font-mono text-lg font-bold">{roadmapMeta.updated}</div>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      <RoadmapView />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-fd-border bg-gradient-to-br from-brand/15 via-fd-card to-brand-3/15 p-10 md:p-12">
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex gap-4">
              <MessageSquarePlus className="mt-1 size-7 shrink-0 text-brand" strokeWidth={1.6} />
              <div>
                <h2 className="text-2xl font-bold">你的项目需要哪些网络能力？</h2>
                <p className="mt-2 max-w-xl text-fd-muted-foreground">
                  新芯片适配、新协议、性能指标或交付时间要求，欢迎提前告诉我们，我们会据此调整优先级与排期。
                </p>
              </div>
            </div>
            <Link
              href="/docs/nic-driver/feedback"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-fd-foreground px-6 text-sm font-semibold text-fd-background transition hover:opacity-90"
            >
              提交需求 <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
