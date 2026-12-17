import type { ReactNode } from 'react';
import { ArrowUpRight, Package } from 'lucide-react';
import { PlainCode } from './code';

/**
 * Card describing how to obtain a package from Armory. Children are MDX content
 * (paragraphs, fenced code blocks); `href` / `linkLabel` render the "详细内容参考" line.
 * Replaces the hand-written `<div class="armory-card">` blocks.
 */
export function ArmoryCard({
  title = 'Armory 获取',
  href,
  linkLabel,
  children,
}: {
  title?: string;
  href?: string;
  linkLabel?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative my-4 mb-8 overflow-hidden rounded-xl border border-fd-border bg-gradient-to-br from-brand/[0.07] via-fd-card to-emerald-500/[0.05] p-4">
      <div className="not-prose mb-2 flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-lg border border-brand/20 bg-brand/10 text-brand">
          <Package className="size-4" strokeWidth={1.75} />
        </span>
        <span className="text-[0.95rem] font-semibold text-fd-foreground">{title}</span>
      </div>
      <div className="text-sm text-fd-muted-foreground [&>:first-child]:mt-0 [&>:last-child]:mb-0 [&>figure]:my-3 [&>p]:my-2">
        {children}
      </div>
      {href && (
        <p className="not-prose mt-3 mb-0 text-sm text-fd-muted-foreground">
          详细内容参考：
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-semibold text-fd-primary hover:underline"
          >
            {linkLabel ?? href}
            <ArrowUpRight className="size-3.5" />
          </a>
        </p>
      )}
    </div>
  );
}

/** "Armory 获取" card with a generated `armory get` command (VitePress `ArmoryFetch`). */
export function ArmoryFetch({
  pkg,
  command,
  version = '[版本号]',
  detailHref = '#',
}: {
  pkg: string;
  command?: string;
  version?: string;
  detailHref?: string;
}) {
  const packageRef = `@nic_drv/${pkg}`;
  const commandText = command || `armory get ${packageRef}@${version}`;

  return (
    <ArmoryCard href={detailHref} linkLabel={packageRef}>
      <p>
        通过以下命令从 <strong className="text-fd-foreground">Armory</strong> 平台获取当前驱动包：
      </p>
      <PlainCode code={commandText} />
    </ArmoryCard>
  );
}
