import { NumberTicker } from '@/components/ui/number-ticker';
import { chipStats } from '@/lib/data/chips';
import { productStats } from '@/lib/data/products';
import { releaseStats } from '@/lib/data/changelog';

/** 所有数字都由 lib/data 计算得出，更新数据后自动同步 */
const stats = [
  { value: chipStats.total, label: '适配芯片 / 平台', note: `其中国产 ${chipStats.domestic} 款` },
  { value: chipStats.archs, label: 'CPU 架构', note: 'AArch64 · ARM · LoongArch · MIPS · RISC-V' },
  { value: productStats.components, label: '软件组件', note: `${productStats.lines} 条产品线，统一 Armory 发布` },
  { value: releaseStats.total, label: '版本发布', note: `${releaseStats.first.slice(0, 7)} 至今` },
];

export function StatsBand() {
  return (
    <section className="relative border-b border-fd-border bg-fd-card/30">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-fd-border md:grid-cols-4 md:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="group relative px-6 py-10 md:px-8">
            <div className="absolute inset-x-8 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-brand-2 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            <div className="flex items-baseline gap-1">
              <NumberTicker
                value={s.value}
                className="bg-gradient-to-b from-fd-foreground to-fd-foreground/60 bg-clip-text text-5xl font-black tracking-tight text-transparent tabular-nums dark:from-white dark:to-white/50 dark:text-transparent"
              />
            </div>
            <div className="mt-2 text-sm font-semibold">{s.label}</div>
            <div className="mt-1 text-xs text-fd-muted-foreground">{s.note}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
