'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BookOpen, Check, Copy } from 'lucide-react';
import { FlickeringGrid } from '@/components/ui/flickering-grid';
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import { BlurFade } from '@/components/ui/blur-fade';
import { NetworkTopology } from './network-topology';

const ARMORY_CMD = 'armory get @nic_drv/ngbe_nic_drv@1.2.6';

function CopyCommand() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(ARMORY_CMD);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className="group inline-flex items-center gap-3 rounded-lg border border-fd-border bg-fd-card/70 px-3.5 py-2 font-mono text-[12.5px] text-fd-muted-foreground backdrop-blur transition hover:border-brand/40 hover:text-fd-foreground"
    >
      <span className="text-brand-2">$</span>
      <span>{ARMORY_CMD}</span>
      {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5 opacity-60 group-hover:opacity-100" />}
    </button>
  );
}

function RotatingWords({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  return (
    <span className="relative ml-3 inline-flex h-[1.2em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block border-b-4 border-brand-2/60 text-fd-foreground"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-fd-border">
      {/* 背景：闪烁网格 + 品牌色光晕 */}
      <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]">
        <FlickeringGrid
          className="size-full"
          squareSize={3}
          gridGap={7}
          color="rgb(59, 130, 246)"
          maxOpacity={0.35}
          flickerChance={0.12}
        />
      </div>
      <div className="absolute -top-40 left-1/4 -z-10 size-[520px] rounded-full bg-brand/25 blur-[120px]" />
      <div className="absolute -top-20 right-0 -z-10 size-[420px] rounded-full bg-brand-3/20 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pt-20 pb-24 lg:grid-cols-[1.05fr_1fr] lg:pt-28">
        <div>
          <BlurFade delay={0.05}>
            <div className="inline-flex items-center rounded-full border border-fd-border bg-fd-card/60 backdrop-blur">
              <AnimatedShinyText className="inline-flex items-center gap-2 px-4 py-1 text-[13px]">
                <span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px] shadow-emerald-500" />
                南京翼辉信息 · 网络技术部
              </AnimatedShinyText>
            </div>
          </BlurFade>

          <BlurFade delay={0.15}>
            <h1 className="mt-7 text-5xl leading-[1.12] font-black tracking-tight md:text-[64px]">
              <span className="animate-gradient-x bg-gradient-to-r from-brand via-brand-2 to-brand-3 bg-[length:200%_auto] bg-clip-text text-transparent">
                全链路网络软件
              </span>
              <br />
              <span className="text-4xl font-extrabold md:text-5xl">
                为 SylixOS 提供
                <RotatingWords words={['网卡驱动', '工业协议', '网络工具', '环网与路由']} />
              </span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.25}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-fd-muted-foreground">
              从网卡芯片到上层协议，覆盖驱动、协议栈、网络安全与网络产品，为集团内各业务团队提供高性能、高可靠、自主可控的完整网络能力。
            </p>
          </BlurFade>

          <BlurFade delay={0.35}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/products">
                <ShimmerButton
                  className="h-11 gap-2 px-6 text-[15px] font-semibold"
                  background="linear-gradient(135deg,#2563eb,#3b82f6 50%,#0891b2)"
                  shimmerColor="#a5f3fc"
                >
                  探索产品 <ArrowRight className="size-4" />
                </ShimmerButton>
              </Link>
              <Link
                href="/docs/nic-driver"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-fd-border bg-fd-card/60 px-6 text-[15px] font-semibold backdrop-blur transition hover:border-brand/50 hover:bg-fd-accent"
              >
                <BookOpen className="size-4" /> 阅读文档
              </Link>
            </div>
          </BlurFade>

          <BlurFade delay={0.45}>
            <div className="mt-8">
              <CopyCommand />
              <p className="mt-2 text-xs text-fd-muted-foreground">所有组件均通过 Armory 包管理器发布，按需安装、独立升级。</p>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.3} className="hidden lg:block">
          <div className="relative rounded-3xl border border-fd-border bg-fd-card/40 p-8 pt-10 backdrop-blur-sm">
            <div className="absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-brand-2/70 to-transparent" />
            <NetworkTopology />
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
