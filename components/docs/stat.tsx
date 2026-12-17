import { NumberTicker } from '@/components/ui/number-ticker';
import { cn } from '@/lib/utils';

export interface Stat {
  value: string;
  label: string;
}

/** Animate plain counts like "6" or "20+"; leave values such as "1G×2" or "40G" static. */
function StatValue({ value, animate }: { value: string; animate: boolean }) {
  const m = animate ? /^(\d+)(\+?)$/.exec(value.trim()) : null;
  if (m && Number(m[1]) >= 2) {
    return (
      <>
        <NumberTicker value={Number(m[1])} className="tracking-tight text-inherit dark:text-inherit" />
        {m[2]}
      </>
    );
  }
  return <>{value}</>;
}

/** Compact stat tile: big value on top, small label below. */
export function StatTile({
  value,
  label,
  animate = false,
  className,
}: Stat & { animate?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg border border-fd-border bg-fd-muted/50 px-3 py-2.5 text-center leading-snug',
        className,
      )}
    >
      <span className="max-w-full text-base font-semibold tracking-tight text-fd-primary [overflow-wrap:anywhere]">
        <StatValue value={value} animate={animate} />
      </span>
      <span className="text-[0.7rem] leading-tight text-fd-muted-foreground">{label}</span>
    </div>
  );
}

export function StatGrid({
  stats,
  animate,
  className,
}: {
  stats: Stat[];
  animate?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('grid gap-2', className)}>
      {stats.map((s) => (
        <StatTile key={s.label + s.value} {...s} animate={animate} />
      ))}
    </div>
  );
}
