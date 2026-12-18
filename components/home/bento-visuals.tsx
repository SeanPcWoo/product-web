'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { chips } from '@/lib/data/chips';
import { osChanges, osModules, type OsModule } from '@/lib/data/os-changes';
import { cn } from '@/lib/utils';
import { AnimatedSpan, Terminal, TypingAnimation } from '@/components/ui/terminal';

/* ───────────────── 网卡驱动库：芯片墙，随机「点亮」模拟数据包流过 ───────────────── */
export function ChipWall() {
  const list = chips.slice(0, 24);
  const [lit, setLit] = useState<number[]>([1, 7, 14]);
  useEffect(() => {
    const t = setInterval(() => {
      setLit(Array.from({ length: 4 }, () => Math.floor(Math.random() * list.length)));
    }, 900);
    return () => clearInterval(t);
  }, [list.length]);

  return (
    <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]">
      <div className="grid grid-cols-4 gap-2 p-5 sm:grid-cols-6">
        {list.map((c, i) => {
          const on = lit.includes(i);
          return (
            <div
              key={c.name}
              className={cn(
                'rounded-md border px-2 py-1.5 transition-all duration-500',
                on
                  ? 'border-brand-2/60 bg-brand-2/10 shadow-[0_0_18px_-4px] shadow-brand-2/70'
                  : 'border-fd-border bg-fd-card/60',
              )}
            >
              <div className="truncate font-mono text-[10.5px] font-semibold">{c.name}</div>
              <div className="flex items-center gap-1 text-[9px] text-fd-muted-foreground">
                <span className={cn('size-1 rounded-full', c.status === 'stable' ? 'bg-emerald-500' : 'bg-amber-500')} />
                <span className="truncate">{c.vendor ?? c.driver}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────── 网络工具：终端演示（输出摘自 xgro 文档） ───────────────── */
export function ToolsTerminal() {
  return (
    <Terminal className="max-h-none max-w-none rounded-none border-0 bg-transparent text-[11.5px] leading-relaxed [&_pre]:overflow-x-auto [&_pre]:p-4">
      <TypingAnimation className="text-brand-2">$ xgro en1 on</TypingAnimation>
      <TypingAnimation className="text-brand-2">$ xgro show en1</TypingAnimation>
      <AnimatedSpan className="text-fd-muted-foreground">==============================================</AnimatedSpan>
      <AnimatedSpan> Interface: en1        (Netdev Index: 1)</AnimatedSpan>
      <AnimatedSpan className="text-fd-muted-foreground">==============================================</AnimatedSpan>
      <AnimatedSpan className="text-brand-3"> [ Configuration ]</AnimatedSpan>
      <AnimatedSpan>
        <span>
          {'   GRO State            : '}
          <span className="text-emerald-500">Enabled</span>
        </span>
      </AnimatedSpan>
      <AnimatedSpan>{'   Max Flows            : 64'}</AnimatedSpan>
      <AnimatedSpan>{'   Max Merge Count      : 64 packets'}</AnimatedSpan>
      <AnimatedSpan>{'   Max Merge Size       : 65535 bytes'}</AnimatedSpan>
      <AnimatedSpan>{'   Flow Timeout         : 20 ms'}</AnimatedSpan>
      <AnimatedSpan>{'   Timer Interval       : 20 ms'}</AnimatedSpan>
      <TypingAnimation className="text-brand-2">$ ifethtool -i en0</TypingAnimation>
    </Terminal>
  );
}

/* ───────────────── 网络产品：ERPS 环网故障倒换示意 ───────────────── */
const N = 6;
const R = 74;
const C = 100;
const nodes = Array.from({ length: N }, (_, i) => {
  const a = (Math.PI * 2 * i) / N - Math.PI / 2;
  return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
});

export function RingFailover() {
  const [fault, setFault] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setFault((f) => !f), 3200);
    return () => clearInterval(t);
  }, []);

  // 链路 i: node i -> node i+1；RPL = 链路 5（node5 -> node0）；故障链路 = 链路 2
  const links = nodes.map((n, i) => ({ from: n, to: nodes[(i + 1) % N], i }));

  return (
    <div className="flex h-full flex-col items-center justify-center pb-6">
      <svg viewBox="0 0 200 200" className="h-44 w-44">
        {links.map(({ from, to, i }) => {
          const isRpl = i === N - 1;
          const isFault = i === 2;
          let stroke = 'stroke-brand/60';
          let dash: string | undefined;
          if (isRpl) {
            stroke = fault ? 'stroke-emerald-500' : 'stroke-amber-500';
            dash = fault ? undefined : '4 4';
          }
          if (isFault && fault) {
            stroke = 'stroke-rose-500';
            dash = '2 5';
          }
          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              strokeWidth={2.2}
              strokeDasharray={dash}
              className={cn('transition-all duration-500', stroke)}
            />
          );
        })}
        {fault && (
          <g transform={`translate(${(nodes[2].x + nodes[3].x) / 2} ${(nodes[2].y + nodes[3].y) / 2})`}>
            <circle r="7" className="fill-fd-background stroke-rose-500" strokeWidth={1.5} />
            <path d="M-3 -3 L3 3 M3 -3 L-3 3" className="stroke-rose-500" strokeWidth={1.6} />
          </g>
        )}
        {nodes.map((n, i) => (
          <g key={i}>
            <rect
              x={n.x - 11}
              y={n.y - 8}
              width={22}
              height={16}
              rx={4}
              className="fill-fd-card stroke-fd-foreground/30"
              strokeWidth={1}
            />
            <circle cx={n.x - 5} cy={n.y} r={1.6} className="fill-emerald-500" />
            <circle cx={n.x} cy={n.y} r={1.6} className="fill-emerald-500/60" />
            <circle cx={n.x + 5} cy={n.y} r={1.6} className="fill-emerald-500/30" />
          </g>
        ))}
        {/* 流动数据包 */}
        <motion.circle
          r={3.2}
          className="fill-brand-2"
          style={{ filter: 'drop-shadow(0 0 4px #22d3ee)' }}
          animate={{
            cx: fault
              ? [nodes[2].x, nodes[1].x, nodes[0].x, nodes[5].x, nodes[4].x, nodes[3].x]
              : [nodes[0].x, nodes[1].x, nodes[2].x, nodes[3].x, nodes[4].x, nodes[5].x],
            cy: fault
              ? [nodes[2].y, nodes[1].y, nodes[0].y, nodes[5].y, nodes[4].y, nodes[3].y]
              : [nodes[0].y, nodes[1].y, nodes[2].y, nodes[3].y, nodes[4].y, nodes[5].y],
          }}
          transition={{ duration: 2.6, ease: 'linear', repeat: Infinity }}
        />
        <text x={C} y={C - 4} textAnchor="middle" className="fill-fd-foreground text-[11px] font-bold">
          ERPS
        </text>
        <text x={C} y={C + 10} textAnchor="middle" className="fill-fd-muted-foreground font-mono text-[7px]">
          {fault ? 'RPL OPEN' : 'RPL BLOCKED'}
        </text>
      </svg>
      <div className="mt-1 flex items-center gap-2 text-[11px]">
        <span
          className={cn(
            'rounded-full px-2 py-0.5 font-medium ring-1 transition-colors',
            fault ? 'bg-rose-500/10 text-rose-500 ring-rose-500/30' : 'bg-emerald-500/10 text-emerald-500 ring-emerald-500/30',
          )}
        >
          {fault ? '链路故障 → RPL 放开，业务倒换' : '环网正常 · RPL 阻塞防环'}
        </span>
      </div>
    </div>
  );
}

/* ───────────────── 网络协议：协议栈分层，数据包上下穿梭 ───────────────── */
const layers = [
  { name: 'MQTT 3.1.1 / 5.0', ours: true },
  { name: 'EtherCAT 主站 · CoE / EoE', ours: true },
  { name: 'TCP / UDP / IP', ours: false },
  { name: 'Ethernet MAC', ours: false },
  { name: '网卡驱动 · PHY', ours: true },
];

export function ProtocolStack() {
  return (
    <div className="relative flex h-full flex-col justify-center gap-1.5 pr-10 pb-6 pl-6">
      <div className="absolute top-[14%] right-[19px] bottom-[18%] w-px bg-gradient-to-b from-brand/10 via-brand-2/50 to-brand/10" />
      {layers.map((l) => (
        <div
          key={l.name}
          className={cn(
            'relative rounded-md border px-3 py-1.5 font-mono text-[11px]',
            l.ours ? 'border-brand/40 bg-brand/10 text-fd-foreground' : 'border-fd-border bg-fd-card/50 text-fd-muted-foreground',
          )}
        >
          {l.name}
        </div>
      ))}
      <motion.div
        className="absolute right-[15px] size-2.5 rounded-full bg-brand-2 shadow-[0_0_12px] shadow-brand-2"
        animate={{ top: ['14%', '82%', '14%'] }}
        transition={{ duration: 3.4, ease: 'easeInOut', repeat: Infinity }}
      />
    </div>
  );
}

/* ───────────────── 开发工具：sydev 开发流水线 ───────────────── */
const steps = [
  { cmd: 'sydev workspace init', label: '初始化工作空间' },
  { cmd: 'sydev project create', label: '创建工程' },
  { cmd: 'sydev build my-app', label: '编译构建' },
  { cmd: 'sydev device add', label: '添加设备' },
  { cmd: 'sydev upload my-app', label: '部署上传' },
];

export function SydevPipeline({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % (steps.length + 1)), 1100);
    return () => clearInterval(t);
  }, []);
  return (
    <div className={cn('flex h-full items-center px-6', compact && 'pb-6')}>
      <div className={cn('grid w-full grid-cols-1 gap-2', !compact && 'sm:grid-cols-5')}>
        {steps.map((s, i) => {
          const done = i < active;
          const now = i === active;
          return (
            <div
              key={s.cmd}
              className={cn(
                'relative rounded-lg border transition-all duration-500',
                compact ? 'flex items-center justify-between gap-3 px-3 py-2' : 'p-3',
                done && 'border-emerald-500/40 bg-emerald-500/5',
                now && 'border-brand-2/60 bg-brand-2/10 shadow-[0_0_24px_-6px] shadow-brand-2/60',
                !done && !now && 'border-fd-border bg-fd-card/50',
              )}
            >
              <div className="flex items-center gap-1.5 text-[11px] text-fd-muted-foreground">
                <span
                  className={cn(
                    'flex size-4 items-center justify-center rounded-full text-[9px] font-bold',
                    done ? 'bg-emerald-500 text-white' : now ? 'bg-brand-2 text-black' : 'bg-fd-muted',
                  )}
                >
                  {done ? '✓' : i + 1}
                </span>
                {s.label}
              </div>
              <div className={cn('font-mono text-[11px] leading-snug font-semibold break-words', !compact && 'mt-1.5')}>{s.cmd}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────── 操作系统网络：内核网络模块与修改记录 ───────────────── */
const moduleOrder: OsModule[] = ['socket', 'stack', 'bridge', 'timestamp', 'netdev', 'compat'];

const changedModules = moduleOrder.filter((m) => osChanges.some((c) => c.module === m));

export function OsKernelStack() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (changedModules.length < 2) return;
    const t = setInterval(() => setActive((a) => (a + 1) % changedModules.length), 2800);
    return () => clearInterval(t);
  }, []);
  const current = changedModules[active] ?? moduleOrder[0];
  const latest = osChanges.find((c) => c.module === current);

  return (
    <div className="grid h-full gap-4 p-6 pt-2 md:grid-cols-[1fr_1.1fr] md:pt-6">
      <div className="flex flex-col justify-center gap-1.5">
        {moduleOrder.map((m) => {
          const changes = osChanges.filter((c) => c.module === m);
          const on = m === current;
          return (
            <div
              key={m}
              className={cn(
                'flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[11px] transition-all duration-500',
                on ? 'border-brand-2/60 bg-brand-2/10 shadow-[0_0_18px_-6px] shadow-brand-2/70' : 'border-fd-border bg-fd-card/50',
              )}
            >
              <span className="truncate">{osModules[m].label}</span>
              {changes.length > 0 && (
                <span className="ml-auto rounded bg-fd-muted px-1.5 text-[10px] text-fd-muted-foreground">{changes.length} 项修改</span>
              )}
            </div>
          );
        })}
      </div>
      <div className="relative overflow-hidden rounded-lg border border-fd-border bg-fd-background/70 p-3.5 font-mono text-[11px] leading-relaxed">
        <div className="text-brand-2">$ git log --oneline -- net/{current}</div>
        <motion.div key={current} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          {latest ? (
            <>
              <div className="mt-1.5">
                <span className="text-amber-500">{(latest.commit ?? latest.id).slice(0, 8)}</span> {latest.title}
              </div>
              {latest.items?.slice(0, 2).map((it) => (
                <div key={it} className="text-fd-muted-foreground">
                  <span className="text-emerald-500">+</span> {it.replace(/`/g, '')}
                </div>
              ))}
              <div className="mt-1.5 text-fd-muted-foreground">
                kernel: <span className="text-fd-foreground">{latest.kernel}</span>
              </div>
            </>
          ) : (
            <div className="mt-1.5 text-fd-muted-foreground">（暂无记录）</div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
