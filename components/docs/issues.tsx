import type { ReactNode } from 'react';
import { CircleAlert, CircleCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Vertical list of `Issue` rows (replaces `.issues` / `.it-issues`). */
export function IssueList({ children }: { children: ReactNode }) {
  return <div className="not-prose my-4 flex flex-col gap-2">{children}</div>;
}

/**
 * One known-issue row. `status="open"` is amber, `status="resolved"` is green.
 * Either pass `children` (single line text) or `title` + `meta` (issue tracker style).
 */
export function Issue({
  status = 'open',
  label,
  title,
  meta,
  children,
}: {
  status?: 'open' | 'resolved';
  /** Pill text, defaults to 已知 / 已修复. */
  label?: string;
  title?: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  const resolved = status === 'resolved';
  const Icon = resolved ? CircleCheck : CircleAlert;

  return (
    <div className="flex items-start gap-3 rounded-lg border border-fd-border bg-fd-card px-3.5 py-2.5">
      <Icon
        className={cn(
          'mt-0.5 size-4 shrink-0',
          resolved ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400',
        )}
      />
      <span
        className={cn(
          'mt-px shrink-0 rounded px-1.5 py-0.5 text-[0.68rem] leading-none font-semibold ring-1 ring-inset',
          resolved
            ? 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400'
            : 'bg-amber-500/10 text-amber-700 ring-amber-500/25 dark:text-amber-400',
        )}
      >
        {label ?? (resolved ? '已修复' : '已知')}
      </span>
      <div className="min-w-0 flex-1 text-sm leading-relaxed text-fd-muted-foreground">
        {title && <div className="font-medium text-fd-foreground">{title}</div>}
        {meta && <div className="mt-0.5 text-xs">{meta}</div>}
        {children}
      </div>
    </div>
  );
}
