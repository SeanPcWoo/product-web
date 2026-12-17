import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, Boxes, Code2, Cpu, Layers, Network, Terminal as TerminalIcon, type LucideIcon } from 'lucide-react';
import { MagicCard } from '@/components/ui/magic-card';
import { BorderBeam } from '@/components/ui/border-beam';
import { BlurFade } from '@/components/ui/blur-fade';
import { productLines, type ProductLine } from '@/lib/data/products';
import { cn } from '@/lib/utils';
import { SectionHeading } from './section-heading';
import { ChipWall, OsKernelStack, ProtocolStack, RingFailover, SydevPipeline, ToolsTerminal } from './bento-visuals';

const zhNum = ['零', '一', '两', '三', '四', '五', '六', '七', '八', '九', '十'];

const icons: Record<ProductLine['id'], LucideIcon> = {
  'nic-driver': Cpu,
  'os-network': Layers,
  'network-products': Boxes,
  protocols: Network,
  tools: TerminalIcon,
  'dev-tools': Code2,
};

function Tile({
  line,
  className,
  visual,
  visualClassName,
  beam,
  layout = 'stack',
}: {
  line: ProductLine;
  className?: string;
  visual: ReactNode;
  visualClassName?: string;
  beam?: boolean;
  layout?: 'stack' | 'row';
}) {
  const Icon = icons[line.id];
  return (
    <Link href={line.href} className={cn('group/tile block rounded-2xl', className)}>
      <MagicCard
        className="h-full rounded-2xl"
        gradientSize={260}
        gradientColor="rgba(59,130,246,0.10)"
        gradientFrom="#3b82f6"
        gradientTo="#8b5cf6"
      >
        <div className={cn('flex h-full', layout === 'row' ? 'flex-col md:flex-row' : 'flex-col')}>
          <div className={cn('relative z-10 p-6', layout === 'row' && 'md:w-[36%] md:shrink-0')}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl border border-brand/25 bg-gradient-to-br from-brand/15 to-brand-3/15">
                  <Icon className="size-5 text-brand" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="text-lg leading-tight font-bold">{line.title}</h3>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-fd-muted-foreground uppercase">{line.en}</div>
                </div>
              </div>
              <ArrowUpRight className="size-5 text-fd-muted-foreground transition group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5 group-hover/tile:text-brand" />
            </div>
            <p className="mt-4 text-sm font-semibold text-brand-2">{line.tagline}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">{line.desc}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {line.components.slice(0, 6).map((c) => (
                <span key={c.name} className="rounded-md border border-fd-border bg-fd-muted/60 px-2 py-0.5 font-mono text-[11px] text-fd-muted-foreground">
                  {c.name}
                </span>
              ))}
            </div>
          </div>
          <div className={cn('relative min-h-[200px] flex-1 overflow-hidden', visualClassName)}>{visual}</div>
        </div>
        {beam && <BorderBeam size={120} duration={9} colorFrom="#22d3ee" colorTo="#8b5cf6" />}
      </MagicCard>
    </Link>
  );
}

export function ProductBento() {
  const by = Object.fromEntries(productLines.map((p) => [p.id, p])) as Record<ProductLine['id'], ProductLine>;
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Product Matrix"
        title={
          <>
            {zhNum[productLines.length] ?? productLines.length}条产品线，<span className="bg-gradient-to-r from-brand to-brand-2 bg-clip-text text-transparent">覆盖网络全栈</span>
          </>
        }
        desc="从网卡芯片驱动、内核网络到工业协议、网络工具与独立网络产品，构建 SylixOS 上完整、可复用的网络能力。"
      />
      <div className="grid gap-4 lg:grid-cols-3 [&>*]:min-w-0">
        <BlurFade inView className="lg:col-span-2">
          <Tile line={by['nic-driver']} visual={<ChipWall />} beam className="h-full" />
        </BlurFade>
        <BlurFade inView delay={0.08} className="lg:row-span-2">
          <Tile
            line={by.tools}
            className="h-full"
            visual={<ToolsTerminal />}
            visualClassName="border-t border-fd-border bg-fd-background/60 font-mono"
          />
        </BlurFade>
        <BlurFade inView delay={0.12}>
          <Tile line={by['network-products']} visual={<RingFailover />} className="h-full" />
        </BlurFade>
        <BlurFade inView delay={0.16}>
          <Tile line={by.protocols} visual={<ProtocolStack />} className="h-full" />
        </BlurFade>
        <BlurFade inView delay={0.2} className="lg:col-span-2">
          <Tile line={by['os-network']} visual={<OsKernelStack />} layout="row" beam className="h-full" />
        </BlurFade>
        <BlurFade inView delay={0.24}>
          <Tile line={by['dev-tools']} visual={<SydevPipeline compact />} className="h-full" />
        </BlurFade>
      </div>
    </section>
  );
}
