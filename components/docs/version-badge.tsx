import versions from '@/lib/data/versions';
import { Pill, statusLabel, statusTone, type Status } from './status';

export interface VersionEntry {
  version: string;
  status?: string;
  updated?: string;
}

const table = versions as Record<string, VersionEntry>;

export function getVersion(product: string): VersionEntry | undefined {
  return table[product];
}

/**
 * Version pill for a product, read at build time from `docs/public/versions.json`
 * (keys like `nic-driver/ngbe`). Colour follows the release status.
 */
export function VersionBadge({ product, className }: { product: string; className?: string }) {
  const entry = getVersion(product);
  if (!entry) return null;
  const status = entry.status ?? 'stable';
  const label = statusLabel[status as Status] ?? status;

  return (
    <Pill
      tone={statusTone(status)}
      dot
      className={className}
      title={entry.updated ? `${label} · 更新于 ${entry.updated}` : label}
    >
      <span className="font-mono">{entry.version}</span>
      <span className="opacity-70">· {label}</span>
    </Pill>
  );
}
