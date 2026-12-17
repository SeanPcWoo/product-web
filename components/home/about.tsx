import Link from 'next/link';
import { Activity, ArrowRight, Cpu, Network, Router, ShieldCheck, Terminal, Zap, Puzzle } from 'lucide-react';
import { OrbitingCircles } from '@/components/ui/orbiting-circles';
import { SectionHeading } from './section-heading';

const values = [
  { icon: Cpu, title: '驱动支持', desc: '覆盖主流 PCIe 与 SoC 网卡，持续扩充国产芯片适配' },
  { icon: Zap, title: '面向集团', desc: '优先为集团内部业务团队提供稳定、及时的网络支撑' },
  { icon: ShieldCheck, title: '质量优先', desc: '严格测试验证，保障驱动与工具在现场长期可靠运行' },
  { icon: Puzzle, title: '独立产品', desc: '环网冗余、动态路由等独立产品已进入稳定交付' },
];

function Orb({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex size-full items-center justify-center rounded-full border border-fd-border bg-fd-card shadow-[0_0_20px_-6px] shadow-brand/60">
      {children}
    </div>
  );
}

export function About() {
  return (
    <section className="relative overflow-hidden border-t border-fd-border">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            className="mb-8"
            eyebrow="About Us"
            title="翼辉信息 · 网络技术部"
            desc="我们深耕 SylixOS 平台的网络基础软件研发：当前主要面向集团内部各部门与业务团队提供高质量的网络驱动与工具支撑，同时推进面向市场的独立网络产品。"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl border border-fd-border bg-fd-card/60 p-4 transition hover:border-brand/40">
                <v.icon className="size-5 text-brand" strokeWidth={1.6} />
                <div className="mt-2 font-semibold">{v.title}</div>
                <div className="mt-1 text-sm text-fd-muted-foreground">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex h-[420px] scale-75 items-center justify-center sm:scale-100">
          <div className="absolute size-72 rounded-full bg-brand/15 blur-3xl" />
          <div className="relative z-10 flex size-24 items-center justify-center rounded-3xl border border-brand/40 bg-fd-card shadow-[0_0_60px_-10px] shadow-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" className="size-12" />
          </div>
          <OrbitingCircles radius={110} duration={24} iconSize={44}>
            <Orb><Cpu className="size-5 text-brand" /></Orb>
            <Orb><Network className="size-5 text-brand-2" /></Orb>
            <Orb><Terminal className="size-5 text-brand-3" /></Orb>
          </OrbitingCircles>
          <OrbitingCircles radius={180} duration={36} iconSize={48} reverse>
            <Orb><Router className="size-5 text-brand-2" /></Orb>
            <Orb><ShieldCheck className="size-5 text-emerald-500" /></Orb>
            <Orb><Activity className="size-5 text-brand" /></Orb>
            <Orb><span className="font-mono text-[10px] font-bold">PTP</span></Orb>
            <Orb><span className="font-mono text-[10px] font-bold">ECAT</span></Orb>
          </OrbitingCircles>
        </div>
      </div>

      {/* CTA */}
      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-fd-border bg-gradient-to-br from-brand/15 via-fd-card to-brand-3/15 p-10 md:p-14">
          <div className="absolute -top-24 -right-24 size-72 rounded-full bg-brand-2/20 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h3 className="text-2xl font-bold md:text-3xl">项目需要网络能力支持？</h3>
              <p className="mt-2 max-w-xl text-fd-muted-foreground">新芯片适配、协议移植、性能调优或现场问题排查，欢迎通过问题反馈与我们联系。</p>
            </div>
            <div className="flex gap-3">
              <Link href="/docs/nic-driver/feedback" className="inline-flex h-11 items-center gap-2 rounded-full bg-fd-foreground px-6 text-sm font-semibold text-fd-background transition hover:opacity-90">
                问题反馈 <ArrowRight className="size-4" />
              </Link>
              <Link href="/docs/nic-driver/getting-started" className="inline-flex h-11 items-center rounded-full border border-fd-border bg-fd-card/60 px-6 text-sm font-semibold transition hover:bg-fd-accent">
                快速开始
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
