import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DynamicIcon, type IconProp } from './icons';
import { StatusPill } from './status';
import type { Stat } from './stat';

/** Shared hover treatment: subtle border, lift and a soft brand glow. */
export const cardHover =
  'transition duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_12px_40px_-16px_rgb(59_130_246/0.45)]';

function Glow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-[radial-gradient(circle,rgb(59_130_246/0.22),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />
  );
}

export interface PlatformCardProps {
  href: string;
  chip: string;
  manufacturer: string;
  pkg: string;
  status: 'stable' | 'beta' | 'wip' | 'dev';
  statusLabel?: string;
  specs: Stat[];
  tags?: string[];
  /** Registered icon name or Lucide component, defaults to `cpu`. */
  icon?: IconProp;
}

/** Card linking to a chip / product page: icon, status, package name, spec tiles and tags. */
export function PlatformCard({
  href,
  chip,
  manufacturer,
  pkg,
  status,
  statusLabel,
  specs,
  tags = [],
  icon,
}: PlatformCardProps) {

  return (
    <Link
      href={href}
      className={cn(
        'not-prose group relative flex flex-col gap-3 overflow-hidden rounded-xl border border-fd-border bg-fd-card p-4 leading-snug text-fd-foreground no-underline',
        cardHover,
      )}
    >
      <Glow />
      <div className="relative flex items-center gap-2.5">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand/20 bg-gradient-to-br from-brand/15 to-brand-3/15 text-brand">
          <DynamicIcon icon={icon} className="size-[18px]" strokeWidth={1.5} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold">{chip}</div>
          <div className="truncate text-xs text-fd-muted-foreground">{manufacturer}</div>
        </div>
        <StatusPill status={status} label={statusLabel} />
      </div>

      <code className="relative self-start rounded-md border border-fd-border bg-fd-muted px-2 py-0.5 font-mono text-xs text-fd-primary">
        {pkg}
      </code>

      {specs.length > 0 && (
        <div className="relative grid grid-cols-3 gap-1.5">
          {specs.map((s) => (
            <div
              key={s.label}
              className="flex min-w-0 flex-col items-center rounded-md border border-fd-border bg-fd-muted/50 px-1 py-1.5 text-center"
            >
              <span className="max-w-full text-[0.78rem] font-semibold [overflow-wrap:anywhere]">{s.value}</span>
              <span className="text-[0.65rem] text-fd-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {tags.length > 0 && (
        <div className="relative flex flex-wrap gap-1">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded px-1.5 py-0.5 text-[0.68rem] text-fd-muted-foreground ring-1 ring-fd-border ring-inset"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="relative mt-auto flex justify-end">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-fd-primary transition-[gap] group-hover:gap-1.5">
          详情 <ArrowRight className="size-3" />
        </span>
      </div>
    </Link>
  );
}

/** Responsive auto-fill grid for `PlatformCard`s (replaces the old `.platform-grid` div). */
export function PlatformGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('not-prose my-4 mb-8 grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4', className)}>
      {children}
    </div>
  );
}
