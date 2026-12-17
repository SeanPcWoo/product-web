import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

export function SectionHeading({
  eyebrow,
  title,
  desc,
  align = 'center',
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}) {
  return (
    <div className={cn('mb-12 flex flex-col gap-3', align === 'center' ? 'items-center text-center' : 'items-start', className)}>
      <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.2em] text-brand uppercase">
        <span className="size-1.5 rounded-full bg-brand shadow-[0_0_8px] shadow-brand" />
        {eyebrow}
      </span>
      <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">{title}</h2>
      {desc && <p className="max-w-2xl text-fd-muted-foreground text-pretty">{desc}</p>}
    </div>
  );
}
