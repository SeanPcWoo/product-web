import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, Boxes, CheckCircle2, Code2, Cpu, Layers, Network, Terminal, type LucideIcon } from 'lucide-react';
import { MagicCard } from '@/components/ui/magic-card';
import { BlurFade } from '@/components/ui/blur-fade';
import { DotPattern } from '@/components/ui/dot-pattern';
import { getVersion, productLines, productStats, type ProductLine } from '@/lib/data/products';
import { cn } from '@/lib/utils';

export const metadata: Metadata = { title: '产品中心' };

const icons: Record<ProductLine['id'], LucideIcon> = {
  'nic-driver': Cpu,
  'os-network': Layers,
  'network-products': Boxes,
  protocols: Network,
  tools: Terminal,
  'dev-tools': Code2,
};

const statusStyle: Record<string, { label: string; cls: string }> = {
  stable: { label: '稳定', cls: 'bg-emerald-500/10 text-emerald-500 ring-emerald-500/25' },
  beta: { label: 'Beta', cls: 'bg-amber-500/10 text-amber-500 ring-amber-500/25' },
  dev: { label: '开发中', cls: 'bg-sky-500/10 text-sky-500 ring-sky-500/25' },
};

export default function ProductsPage() {
  return (
    <main className="flex-1">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-fd-border">
        <DotPattern className="[mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)] text-brand/30" />
        <div className="absolute -top-32 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-14 text-center">
          <BlurFade>
            <span className="font-mono text-[11px] tracking-[0.25em] text-brand uppercase">Products</span>
            <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">产品中心</h1>
            <p className="mx-auto mt-4 max-w-2xl text-fd-muted-foreground">
              围绕 SylixOS 的网络基础软件产品体系：{productStats.lines} 条产品线、{productStats.components} 个软件组件，全部通过 Armory 包管理器统一分发，支持按需安装与独立升级。
            </p>
          </BlurFade>
          <BlurFade delay={0.1}>
            <nav className="mt-8 flex flex-wrap justify-center gap-2">
              {productLines.map((p) => {
                const Icon = icons[p.id];
                return (
                  <a
                    key={p.id}
                    href={`#${p.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card/60 px-4 py-1.5 text-sm backdrop-blur transition hover:border-brand/50 hover:text-brand"
                  >
                    <Icon className="size-4" strokeWidth={1.7} />
                    {p.title}
                    <span className="font-mono text-xs text-fd-muted-foreground">{p.components.length}</span>
                  </a>
                );
              })}
            </nav>
          </BlurFade>
        </div>
      </section>

      {/* Lines */}
      <div className="mx-auto max-w-7xl px-6">
        {productLines.map((line, idx) => {
          const Icon = icons[line.id];
          return (
            <section
              key={line.id}
              id={line.id}
              className={cn('grid scroll-mt-20 gap-10 py-20 lg:grid-cols-[360px_1fr]', idx > 0 && 'border-t border-fd-border')}
            >
              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-brand/25 bg-gradient-to-br from-brand/15 to-brand-3/15">
                  <Icon className="size-6 text-brand" strokeWidth={1.6} />
                </div>
                <div className="mt-5 font-mono text-[11px] tracking-[0.2em] text-fd-muted-foreground uppercase">
                  0{idx + 1} · {line.en}
                </div>
                <h2 className="mt-1 text-3xl font-bold tracking-tight">{line.title}</h2>
                <p className="mt-2 font-semibold text-brand-2">{line.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">{line.desc}</p>
                <ul className="mt-5 space-y-2">
                  {line.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                      {h}
                    </li>
                  ))}
                </ul>
                <Link
                  href={line.href}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-fd-foreground px-5 py-2 text-sm font-semibold text-fd-background transition hover:opacity-90"
                >
                  <BookOpen className="size-4" /> 查看文档
                </Link>
              </div>

              <div className="grid content-start gap-4 sm:grid-cols-2">
                {line.components.map((c, i) => {
                  const v = getVersion(c.versionKey);
                  const st = statusStyle[v?.status ?? 'stable'];
                  return (
                    <BlurFade key={c.name} inView delay={i * 0.04}>
                      <Link href={c.href} className="group block h-full rounded-2xl">
                        <MagicCard
                          className="h-full rounded-2xl"
                          gradientSize={220}
                          gradientColor="rgba(59,130,246,0.10)"
                          gradientFrom="#3b82f6"
                          gradientTo="#22d3ee"
                        >
                          <div className="flex h-full flex-col p-5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="font-mono text-base font-bold">{c.name}</div>
                              {v && <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-medium ring-1', st.cls)}>{st.label}</span>}
                            </div>
                            <p className="mt-2 flex-1 text-sm text-fd-muted-foreground">{c.desc}</p>
                            <div className="mt-4 flex flex-wrap items-center gap-1.5">
                              {c.tags?.map((t) => (
                                <span key={t} className="rounded-md bg-fd-muted px-1.5 py-0.5 text-[11px] text-fd-muted-foreground">
                                  {t}
                                </span>
                              ))}
                            </div>
                            <div className="mt-4 flex items-center justify-between border-t border-fd-border pt-3 text-xs">
                              <span className="font-mono text-fd-muted-foreground">
                                {v ? (
                                  <>
                                    <span className="text-fd-foreground">{v.version}</span> · {v.updated}
                                  </>
                                ) : (
                                  c.meta ?? '—'
                                )}
                              </span>
                              <span className="inline-flex items-center gap-1 font-semibold text-brand opacity-70 transition group-hover:opacity-100">
                                文档 <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                              </span>
                            </div>
                          </div>
                        </MagicCard>
                      </Link>
                    </BlurFade>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
