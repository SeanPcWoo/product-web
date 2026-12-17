import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { cardHover } from './platform-card';
import { Pill, toneFromLabel } from './status';

export interface ProductCardProps {
  title: string;
  desc: string;
  link: string;
  /** Emoji or short text shown in the icon box (as in the VitePress version). */
  icon?: string;
  tag?: string;
  version?: string;
  updated?: string;
}

/** Larger product card (title, description, tag, version/updated footer). */
export function ProductCard({ title, desc, link, icon, tag, version, updated }: ProductCardProps) {
  return (
    <Link
      href={link}
      className={cn(
        'not-prose group relative flex flex-col overflow-hidden rounded-2xl border border-fd-border bg-fd-card p-5 leading-snug text-fd-foreground no-underline',
        cardHover,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-[radial-gradient(circle,rgb(59_130_246/0.2),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative mb-4 flex items-start justify-between">
        <div className="flex size-12 items-center justify-center rounded-xl border border-brand/20 bg-gradient-to-br from-brand/12 to-brand-3/12 text-2xl">
          {icon}
        </div>
        {tag && <Pill tone={toneFromLabel(tag)}>{tag}</Pill>}
      </div>
      <div className="relative mb-2 text-lg font-semibold tracking-tight">{title}</div>
      <p className="relative mb-5 flex-1 text-sm leading-relaxed text-fd-muted-foreground">{desc}</p>
      <div className="relative mt-auto flex items-center justify-between text-xs text-fd-muted-foreground">
        <div className="flex items-center gap-1.5">
          {version && <code className="rounded bg-fd-muted px-1.5 py-px font-mono">v{version}</code>}
          {version && updated && <span className="opacity-50">·</span>}
          {updated && <span>{updated}</span>}
        </div>
        <span className="inline-flex items-center gap-1 font-semibold text-fd-primary">
          查看详情 <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function ProductGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('not-prose my-6 mb-10 grid grid-cols-1 gap-5 md:grid-cols-[repeat(auto-fill,minmax(300px,1fr))]', className)}>
      {children}
    </div>
  );
}
