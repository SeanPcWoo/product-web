import { Tabs, TabsContent, TabsList, TabsTrigger } from 'fumadocs-ui/components/tabs';
import { cn } from '@/lib/utils';
import { PlainCode } from './code';
import { StatusPill } from './status';

export interface Board {
  name: string;
  vendor?: string;
  status?: 'stable' | 'beta' | 'wip' | 'dev';
  diffs: { label: string; value: string; code?: boolean }[];
  notes?: string[];
  snippet?: string;
  /** Title of the snippet block, defaults to "网卡设备树配置". */
  snippetTitle?: string;
}

const dot: Record<string, string> = {
  stable: 'bg-emerald-500',
  beta: 'bg-amber-500',
  wip: 'bg-blue-500',
  dev: 'bg-blue-500',
};

/** One tab per board: spec tiles, notes and an optional device-tree / code snippet. */
export function BoardTabs({ boards }: { boards: Board[] }) {
  if (boards.length === 0) return null;

  return (
    <Tabs defaultValue="0" className="not-prose my-4 mb-8 border-fd-border bg-fd-card">
      <TabsList className="gap-1 border-b border-fd-border bg-fd-muted/40 px-2">
        {boards.map((b, i) => (
          <TabsTrigger key={b.name} value={String(i)} className="gap-1.5 px-2.5 py-2.5">
            {b.status && <span className={cn('size-1.5 rounded-full', dot[b.status])} />}
            {b.name}
          </TabsTrigger>
        ))}
      </TabsList>

      {boards.map((b, i) => (
        <TabsContent key={b.name} value={String(i)} className="rounded-none bg-fd-card p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
              <span className="text-base font-semibold text-fd-foreground">{b.name}</span>
              {b.vendor && <span className="text-xs text-fd-muted-foreground">{b.vendor}</span>}
            </div>
            {b.status && <StatusPill status={b.status} />}
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-2">
            {b.diffs.map((d) => (
              <div
                key={d.label}
                className="flex min-w-0 flex-col gap-1 rounded-lg border border-fd-border bg-fd-muted/50 px-3 py-2 leading-snug"
              >
                <span className="text-[0.7rem] text-fd-muted-foreground">{d.label}</span>
                <span className="text-sm font-medium break-words text-fd-foreground">
                  {d.code ? (
                    <code className="rounded bg-fd-primary/10 px-1.5 py-0.5 font-mono text-xs break-all text-fd-primary">
                      {d.value}
                    </code>
                  ) : (
                    d.value
                  )}
                </span>
              </div>
            ))}
          </div>

          {b.notes && b.notes.length > 0 && (
            <div className="mt-4">
              <div className="mb-1.5 text-xs font-semibold text-fd-foreground">特殊说明</div>
              <ul className="list-disc space-y-1 ps-5 text-sm leading-relaxed text-fd-muted-foreground marker:text-brand">
                {b.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          )}

          {b.snippet && (
            <div className="mt-4">
              <PlainCode code={b.snippet} title={b.snippetTitle ?? '网卡设备树配置'} />
            </div>
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
