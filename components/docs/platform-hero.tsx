import { ExternalLink } from 'lucide-react';
import { DynamicIcon, type IconProp } from './icons';
import { StatGrid, type Stat } from './stat';
import { getVersion, VersionBadge } from './version-badge';

export interface PlatformHeroProps {
  /** Key in `docs/public/versions.json`, e.g. `nic-driver/ngbe`. */
  product?: string;
  /** Armory package URL ("Armory 获取" button). */
  armory?: string;
  stats?: Stat[];
  /** Registered icon name or Lucide component, defaults to `cpu`. */
  icon?: IconProp;
  /** Optional one-line subtitle (manufacturer · bus · …). Pages normally use frontmatter `description`. */
  manufacturer?: string;
}

/**
 * Spec header for a driver / tool page (replaces the hand-written `plat-hero` block).
 * The page title, description and breadcrumb are rendered by Fumadocs, so this card
 * only carries the version, Armory link and the stat tiles.
 */
export function PlatformHero({ product, armory, stats = [], icon, manufacturer }: PlatformHeroProps) {
  const updated = product ? getVersion(product)?.updated : undefined;

  return (
    <section className="not-prose relative mt-2 mb-8 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-brand/10 blur-3xl"
      />
      <div className="relative flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-fd-border px-4 py-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-brand/20 bg-gradient-to-br from-brand/15 to-brand-3/15 text-brand">
          <DynamicIcon icon={icon} className="size-4" strokeWidth={1.75} />
        </div>
        {manufacturer && <span className="text-sm text-fd-muted-foreground">{manufacturer}</span>}
        {product && <VersionBadge product={product} />}
        {updated && <span className="text-xs text-fd-muted-foreground">更新于 {updated}</span>}
        {armory && (
          <a
            href={armory}
            target="_blank"
            rel="noreferrer"
            className="ms-auto inline-flex items-center gap-1.5 rounded-full bg-fd-primary/10 px-3 py-1 text-xs font-semibold text-fd-primary ring-1 ring-fd-primary/20 transition ring-inset hover:bg-fd-primary/15"
          >
            Armory 获取 <ExternalLink className="size-3" />
          </a>
        )}
      </div>
      {stats.length > 0 && (
        <StatGrid stats={stats} className="relative grid-cols-2 p-4 sm:grid-cols-4 [&>div]:bg-fd-background/50" />
      )}
    </section>
  );
}
