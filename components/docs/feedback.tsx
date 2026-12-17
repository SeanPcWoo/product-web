import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DynamicIcon, resolveIcon, type IconProp } from './icons';
import { cardHover } from './platform-card';

/** Stack of `FeedbackChannel` cards (replaces `.fb-channels`). */
export function FeedbackChannels({ children }: { children: ReactNode }) {
  return <div className="not-prose my-4 mb-8 grid gap-3 sm:grid-cols-3">{children}</div>;
}

/** Contact channel card: icon, title, description and a link (usually `mailto:`). */
export function FeedbackChannel({
  icon,
  title,
  desc,
  href,
  linkLabel = '发送邮件',
}: {
  icon?: IconProp;
  title: string;
  desc: string;
  href: string;
  linkLabel?: string;
}) {

  return (
    <a
      href={href}
      className={cn(
        'group flex flex-col gap-3 rounded-xl border border-fd-border bg-fd-card p-4 leading-snug text-fd-foreground no-underline',
        cardHover,
      )}
    >
      <span className="flex size-9 items-center justify-center rounded-lg border border-brand/20 bg-gradient-to-br from-brand/15 to-brand-3/15 text-brand">
        <DynamicIcon icon={icon} fallback={resolveIcon('mail')} className="size-[18px]" strokeWidth={1.75} />
      </span>
      <span className="flex-1">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="mt-1 block text-xs leading-relaxed text-fd-muted-foreground">{desc}</span>
      </span>
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-fd-primary transition-[gap] group-hover:gap-1.5">
        {linkLabel} <ArrowRight className="size-3" />
      </span>
    </a>
  );
}
