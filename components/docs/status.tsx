import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Release status used across driver / tool pages. `dev` is an alias of `wip`. */
export type Status = 'stable' | 'beta' | 'wip' | 'dev';
type Tone = 'stable' | 'beta' | 'wip' | 'brand' | 'neutral';

const toneClass: Record<Tone, string> = {
  stable: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400',
  beta: 'bg-amber-500/10 text-amber-700 ring-amber-500/25 dark:text-amber-400',
  wip: 'bg-blue-500/10 text-blue-700 ring-blue-500/25 dark:text-blue-400',
  brand: 'bg-fd-primary/10 text-fd-primary ring-fd-primary/25',
  neutral: 'bg-fd-muted text-fd-muted-foreground ring-fd-border',
};

const dotClass: Record<Tone, string> = {
  stable: 'bg-emerald-500',
  beta: 'bg-amber-500',
  wip: 'bg-blue-500',
  brand: 'bg-fd-primary',
  neutral: 'bg-fd-muted-foreground',
};

export const statusLabel: Record<Status, string> = {
  stable: '稳定',
  beta: 'Beta',
  wip: '开发中',
  dev: '开发中',
};

export function statusTone(status: string | undefined): Tone {
  switch (status) {
    case 'stable':
      return 'stable';
    case 'beta':
      return 'beta';
    case 'wip':
    case 'dev':
      return 'wip';
    default:
      return 'neutral';
  }
}

/** Map a free-text tag such as "稳定" / "活跃开发" / "Beta" to a tone. */
export function toneFromLabel(label: string | undefined): Tone {
  const t = (label ?? '').toLowerCase();
  if (t.includes('稳定') || t === 'stable') return 'stable';
  if (t.includes('beta')) return 'beta';
  if (t.includes('活跃') || t.includes('开发') || t === 'wip' || t === 'dev') return 'wip';
  return 'brand';
}

export function Pill({
  tone = 'neutral',
  dot = false,
  className,
  title,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  className?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <span
      title={title}
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset',
        toneClass[tone],
        className,
      )}
    >
      {dot && <span className={cn('size-1.5 rounded-full', dotClass[tone])} />}
      {children}
    </span>
  );
}

/** Small status pill: 稳定 (green) / Beta (amber) / 开发中 (blue). */
export function StatusPill({
  status,
  label,
  className,
}: {
  status?: string;
  /** Override the default label for the status. */
  label?: string;
  className?: string;
}) {
  const text = label ?? (status ? (statusLabel[status as Status] ?? status) : undefined);
  if (!text) return null;
  return (
    <Pill tone={status ? statusTone(status) : toneFromLabel(text)} dot className={className}>
      {text}
    </Pill>
  );
}
