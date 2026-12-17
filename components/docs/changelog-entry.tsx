import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type ReleaseType = 'major' | 'minor' | 'patch' | 'beta';

const typeLabel: Record<ReleaseType, string> = {
  major: '重大版本',
  minor: '功能更新',
  patch: '修复补丁',
  beta: 'Beta',
};

const typeClass: Record<ReleaseType, string> = {
  major: 'bg-red-500/10 text-red-700 ring-red-500/25 dark:text-red-400',
  minor: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400',
  patch: 'bg-blue-500/10 text-blue-700 ring-blue-500/25 dark:text-blue-400',
  beta: 'bg-violet-500/10 text-violet-700 ring-violet-500/25 dark:text-violet-400',
};

/** Changelog card: version, optional package pill, release-type pills, date, MDX body. */
export function ChangelogEntry({
  version,
  date,
  type,
  pkg,
  children,
}: {
  version: string;
  date: string;
  type?: ReleaseType | ReleaseType[];
  pkg?: string;
  children?: ReactNode;
}) {
  const types = type ? (Array.isArray(type) ? type : [type]) : [];
  // "3.0.19" -> "v3.0.19"; keep "HEAD", "GIT HEAD", "v1.0.0-beta" as written
  const versionText = /^\d/.test(version) ? `v${version}` : version;

  return (
    <div
      className={cn(
        'group relative my-4 overflow-hidden rounded-xl border border-fd-border bg-fd-card py-4 ps-6 pe-5 transition',
        'hover:border-brand/40 hover:shadow-[0_8px_30px_-16px_rgb(59_130_246/0.45)]',
      )}
    >
      <span aria-hidden className="absolute inset-y-0 start-0 w-[3px] bg-gradient-to-b from-brand to-brand-3" />
      <div className="not-prose mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-base font-bold tracking-tight text-fd-primary">{versionText}</span>
          {pkg && (
            <span className="rounded-full bg-brand-3/10 px-2.5 py-0.5 font-mono text-xs font-medium text-violet-700 ring-1 ring-brand-3/25 ring-inset dark:text-violet-300">
              {pkg}
            </span>
          )}
          {types.map((t) => (
            <span
              key={t}
              className={cn(
                'rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
                typeClass[t] ?? 'bg-fd-muted text-fd-muted-foreground ring-fd-border',
              )}
            >
              {typeLabel[t] ?? t}
            </span>
          ))}
        </div>
        <time className="text-xs text-fd-muted-foreground tabular-nums">{date}</time>
      </div>
      <div className="text-sm leading-relaxed text-fd-muted-foreground [&_li]:my-1 [&_strong]:text-fd-foreground [&>:first-child]:mt-0 [&>:last-child]:mb-0 [&>ul]:my-0">
        {children}
      </div>
    </div>
  );
}
