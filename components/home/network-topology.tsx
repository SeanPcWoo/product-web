'use client';

import { forwardRef, useRef, type ReactNode } from 'react';
import { AnimatedBeam } from '@/components/ui/animated-beam';
import { cn } from '@/lib/utils';

/**
 * 首屏右侧的「全链路」拓扑图：
 *   网卡芯片（硬件） ──▶ SylixOS 网络栈 ──▶ 协议 / 工具 / 产品
 * 每条连线上都有流动的光束，象征数据包在链路上流动。
 */

const Node = forwardRef<HTMLDivElement, { children: ReactNode; className?: string; sub?: string }>(
  ({ children, className, sub }, ref) => (
    <div
      ref={ref}
      className={cn(
        'relative z-10 flex h-11 min-w-[108px] flex-col items-start justify-center rounded-lg border border-fd-border bg-fd-card/90 px-3 shadow-[0_0_24px_-12px] shadow-brand/60 backdrop-blur',
        className,
      )}
    >
      <span className="font-mono text-[12px] leading-tight font-semibold">{children}</span>
      {sub && <span className="text-[10px] leading-tight text-fd-muted-foreground">{sub}</span>}
    </div>
  ),
);
Node.displayName = 'Node';

const hardware = [
  { name: 'X710', sub: 'Intel · 40G' },
  { name: 'WX1820', sub: '网讯 · 10G' },
  { name: 'RK3588', sub: '瑞芯微 · DW GMAC' },
  { name: 'LS2K2000', sub: '龙芯 · LoongArch' },
  { name: 'N500', sub: '沐创 · 1G×4' },
];

const capabilities = [
  { name: 'EtherCAT', sub: '工业实时协议' },
  { name: 'ring-suit', sub: 'ERPS / MRP 环网' },
  { name: 'FRRouting', sub: 'OSPF / BFD' },
  { name: 'ifethtool', sub: 'ethtool 兼容' },
  { name: 'xgro', sub: '软件 GRO' },
];

const beamLeft = (i: number) => ({
  curvature: (2 - i) * 18,
  duration: 3.2 + i * 0.35,
  delay: i * 0.4,
  pathOpacity: 0.12,
  gradientStartColor: '#3b82f6',
  gradientStopColor: '#22d3ee',
});
const beamRight = (i: number) => ({
  curvature: (2 - i) * 18,
  duration: 3.4 + i * 0.3,
  delay: 1.2 + i * 0.4,
  pathOpacity: 0.12,
  gradientStartColor: '#22d3ee',
  gradientStopColor: '#8b5cf6',
});

export function NetworkTopology({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  // 每个节点一个独立 ref（React Compiler 不允许在 render 中按下标读取 ref 数组）
  const h0 = useRef<HTMLDivElement>(null);
  const h1 = useRef<HTMLDivElement>(null);
  const h2 = useRef<HTMLDivElement>(null);
  const h3 = useRef<HTMLDivElement>(null);
  const h4 = useRef<HTMLDivElement>(null);
  const c0 = useRef<HTMLDivElement>(null);
  const c1 = useRef<HTMLDivElement>(null);
  const c2 = useRef<HTMLDivElement>(null);
  const c3 = useRef<HTMLDivElement>(null);
  const c4 = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className={cn('relative flex w-full items-center justify-between gap-6 py-4', className)}>
      {/* 列标题 */}
      <div className="pointer-events-none absolute -top-4 left-0 font-mono text-[10px] tracking-[0.2em] text-fd-muted-foreground uppercase">
        Hardware · 驱动
      </div>
      <div className="pointer-events-none absolute -top-4 right-0 font-mono text-[10px] tracking-[0.2em] text-fd-muted-foreground uppercase">
        协议 · 工具 · 产品
      </div>

      <div className="flex flex-col gap-5">
        <Node ref={h0} sub={hardware[0].sub}>{hardware[0].name}</Node>
        <Node ref={h1} sub={hardware[1].sub}>{hardware[1].name}</Node>
        <Node ref={h2} sub={hardware[2].sub}>{hardware[2].name}</Node>
        <Node ref={h3} sub={hardware[3].sub}>{hardware[3].name}</Node>
        <Node ref={h4} sub={hardware[4].sub}>{hardware[4].name}</Node>
      </div>

      <div
        ref={centerRef}
        className="relative z-10 flex size-28 flex-col items-center justify-center rounded-2xl border border-brand/40 bg-fd-card shadow-[0_0_60px_-8px] shadow-brand/70"
      >
        <div className="absolute inset-0 -z-10 animate-pulse rounded-2xl bg-gradient-to-br from-brand/25 via-brand-2/10 to-brand-3/25" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" className="size-9" />
        <span className="mt-2 text-[13px] font-bold">SylixOS</span>
        <span className="font-mono text-[9px] tracking-widest text-fd-muted-foreground">NET STACK</span>
      </div>

      <div className="flex flex-col items-end gap-5">
        <Node ref={c0} sub={capabilities[0].sub}>{capabilities[0].name}</Node>
        <Node ref={c1} sub={capabilities[1].sub}>{capabilities[1].name}</Node>
        <Node ref={c2} sub={capabilities[2].sub}>{capabilities[2].name}</Node>
        <Node ref={c3} sub={capabilities[3].sub}>{capabilities[3].name}</Node>
        <Node ref={c4} sub={capabilities[4].sub}>{capabilities[4].name}</Node>
      </div>

      <AnimatedBeam containerRef={containerRef} fromRef={h0} toRef={centerRef} {...beamLeft(0)} />
      <AnimatedBeam containerRef={containerRef} fromRef={h1} toRef={centerRef} {...beamLeft(1)} />
      <AnimatedBeam containerRef={containerRef} fromRef={h2} toRef={centerRef} {...beamLeft(2)} />
      <AnimatedBeam containerRef={containerRef} fromRef={h3} toRef={centerRef} {...beamLeft(3)} />
      <AnimatedBeam containerRef={containerRef} fromRef={h4} toRef={centerRef} {...beamLeft(4)} />
      <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={c0} {...beamRight(0)} />
      <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={c1} {...beamRight(1)} />
      <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={c2} {...beamRight(2)} />
      <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={c3} {...beamRight(3)} />
      <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={c4} {...beamRight(4)} />
    </div>
  );
}
