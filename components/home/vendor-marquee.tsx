import { Marquee } from '@/components/ui/marquee';
import { chips } from '@/lib/data/chips';

const vendors = [
  'Intel', '网讯科技 Wangxun', '沐创科技 Mucse', '裕太微 Motorcomm', '飞腾 Phytium',
  '瑞芯微 Rockchip', '龙芯中科 Loongson', '芯驰科技 SemiDrive', '算能 Sophgo', '复旦微 FMSH', '君正 Ingenic',
];

export function VendorMarquee() {
  const chipNames = chips.map((c) => c.name);
  return (
    <section className="relative overflow-hidden border-b border-fd-border py-10">
      <p className="mb-6 text-center font-mono text-[11px] tracking-[0.25em] text-fd-muted-foreground uppercase">
        已适配主流与国产网卡芯片厂商
      </p>
      <div className="relative">
        <Marquee pauseOnHover className="[--duration:45s] [--gap:3rem]">
          {vendors.map((v) => (
            <span key={v} className="text-lg font-semibold whitespace-nowrap text-fd-muted-foreground/80 transition hover:text-fd-foreground">
              {v}
            </span>
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="mt-2 [--duration:60s] [--gap:1rem]">
          {chipNames.map((n) => (
            <span
              key={n}
              className="rounded-md border border-fd-border bg-fd-card/60 px-3 py-1 font-mono text-xs whitespace-nowrap text-fd-muted-foreground"
            >
              {n}
            </span>
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-fd-background" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-fd-background" />
      </div>
    </section>
  );
}
