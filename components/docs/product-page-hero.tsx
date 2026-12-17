import Link from 'next/link';
import { ArrowRight, CircleCheck, Clock } from 'lucide-react';
import { BorderBeam } from '@/components/ui/border-beam';
import { DynamicIcon, type IconProp } from './icons';
import { Pill, toneFromLabel } from './status';
import { StatGrid, type Stat } from './stat';

export interface ProductPageHeroProps {
  title: string;
  /** Optional; landing pages usually put this in frontmatter `description` instead. */
  desc?: string;
  /** Lucide icon component or a registered icon name such as `"cpu"`. */
  icon?: IconProp;
  tag?: string;
  version?: string;
  updated?: string;
  startLink?: string;
  /** 主按钮文字，默认「快速开始」 */
  startLabel?: string;
  changelogLink?: string;
  stats?: Stat[];
  features?: string[];
}

const gridBg = {
  backgroundImage:
    'linear-gradient(to right, rgb(59 130 246 / 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgb(59 130 246 / 0.07) 1px, transparent 1px)',
  backgroundSize: '32px 32px',
  maskImage: 'radial-gradient(ellipse at top left, black 30%, transparent 75%)',
  WebkitMaskImage: 'radial-gradient(ellipse at top left, black 30%, transparent 75%)',
} as const;

/** Hero block for product / section landing pages. */
export function ProductPageHero({
  title,
  desc,
  icon,
  tag,
  version,
  updated,
  startLink,
  startLabel = '快速开始',
  changelogLink,
  stats = [],
  features = [],
}: ProductPageHeroProps) {
  const versionText = version && /^\d/.test(version) ? `v${version}` : version;

  return (
    <section className="not-prose relative mb-10 overflow-hidden rounded-2xl border border-fd-border bg-fd-card">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={gridBg} />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-brand/15 blur-3xl dark:bg-brand/20"
      />
      <BorderBeam size={120} duration={10} colorFrom="#3b82f6" colorTo="#8b5cf6" />

      <div className="relative grid gap-8 p-6 md:grid-cols-2 md:items-center md:p-8">
        <div className="flex flex-col items-start">
          <div className="mb-4 flex size-12 items-center justify-center rounded-xl border border-brand/25 bg-gradient-to-br from-brand/15 to-brand-3/15 text-brand">
            <DynamicIcon icon={icon} className="size-6" strokeWidth={1.5} />
          </div>
          <p className="text-2xl font-bold tracking-tight text-fd-foreground md:text-3xl">{title}</p>
          {desc && <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{desc}</p>}

          {(tag || versionText || updated) && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {tag && (
                <Pill tone={toneFromLabel(tag)} dot>
                  {tag}
                </Pill>
              )}
              {versionText && (
                <code className="rounded-md bg-fd-muted px-2 py-0.5 font-mono text-xs text-fd-muted-foreground">
                  {versionText}
                </code>
              )}
              {updated && <span className="text-xs text-fd-muted-foreground">更新于 {updated}</span>}
            </div>
          )}

          {(changelogLink || startLink) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {startLink && (
                <Link
                  href={startLink}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-br from-brand to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-px hover:shadow-brand/50"
                >
                  {startLabel} <ArrowRight className="size-4" />
                </Link>
              )}
              {changelogLink && (
                <Link
                  href={changelogLink}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-fd-border bg-fd-background/60 px-4 py-2 text-sm font-medium text-fd-muted-foreground transition hover:border-fd-primary/50 hover:text-fd-primary"
                >
                  <Clock className="size-4" /> 更新日志
                </Link>
              )}
            </div>
          )}
        </div>

        {(stats.length > 0 || features.length > 0) && (
          <div className="flex flex-col gap-4">
            {stats.length > 0 && (
              <StatGrid
                stats={stats}
                animate
                className="grid-cols-3 [&>div]:bg-fd-background/60 [&>div]:py-3.5 [&>div>span:first-child]:text-xl"
              />
            )}
            {features.length > 0 && (
              <ul className="flex flex-col gap-2">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-fd-muted-foreground">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
