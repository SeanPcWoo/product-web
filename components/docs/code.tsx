import { Fragment, type ReactNode } from 'react';
import { ChevronDown, FileCode } from 'lucide-react';
import { CodeBlock, Pre } from 'fumadocs-ui/components/codeblock';
import { cn } from '@/lib/utils';

/**
 * Un-highlighted code block with the standard Fumadocs frame and copy button.
 * Used for code that lives in JS data (board snippets, Armory commands).
 */
export function PlainCode({
  code,
  title,
  className,
}: {
  code: string;
  title?: ReactNode;
  className?: string;
}) {
  const lines = code.replace(/\n$/, '').split('\n');
  return (
    <CodeBlock title={title} className={cn('my-0', className)}>
      <Pre>
        <code>
          {lines.map((line, i) => (
            // newline lives between the `.line` spans, as in Shiki output, so copy keeps line breaks
            <Fragment key={i}>
              {i > 0 && '\n'}
              <span className="line">{line}</span>
            </Fragment>
          ))}
        </code>
      </Pre>
    </CodeBlock>
  );
}

/**
 * Collapsible card holding a long code listing (e.g. the shared device-tree node).
 * Replaces the `<details class="base-dts-card">` block.
 */
export function CodeDetails({
  title,
  description,
  code,
  codeTitle,
  defaultOpen = false,
}: {
  title: string;
  description?: string;
  code: string;
  codeTitle?: string;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="not-prose group my-4 overflow-hidden rounded-xl border border-fd-border bg-fd-card"
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 transition-colors select-none hover:bg-fd-muted/60 [&::-webkit-details-marker]:hidden">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-brand/20 bg-gradient-to-br from-brand/15 to-brand-3/15 text-brand">
          <FileCode className="size-4" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-fd-foreground">{title}</span>
          {description && <span className="block text-xs text-fd-muted-foreground">{description}</span>}
        </span>
        <span className="hidden text-xs text-fd-muted-foreground sm:inline group-open:hidden">展开</span>
        <span className="hidden text-xs text-fd-muted-foreground group-open:sm:inline">收起</span>
        <ChevronDown className="size-4 shrink-0 text-fd-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-fd-border p-3">
        <PlainCode code={code} title={codeTitle} />
      </div>
    </details>
  );
}
