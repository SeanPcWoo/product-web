'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, GitBranch, GitCommitHorizontal, GitMerge, Search } from 'lucide-react';
import {
  osChanges,
  osChangeStatus,
  osChangeTypes,
  osModules,
  type OsChangeStatus,
  type OsModule,
} from '@/lib/data/os-changes';
import { cn } from '@/lib/utils';

/* ───────────── 模块总览：每个内核网络模块的修改数量与最近一次修改 ───────────── */
export function OsModuleGrid() {
  return (
    <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {(Object.keys(osModules) as OsModule[]).map((m) => {
        const list = osChanges.filter((c) => c.module === m);
        const latest = list[0];
        return (
          <Link
            key={m}
            href={`/docs/os-network/changes?module=${m}`}
            className="group flex flex-col rounded-xl border border-fd-border bg-fd-card p-4 no-underline transition hover:-translate-y-0.5 hover:border-brand/40"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-fd-foreground">{osModules[m].label}</span>
              <span className="rounded-full bg-fd-muted px-2 py-0.5 font-mono text-[11px] text-fd-muted-foreground">{list.length} 项</span>
            </div>
            <p className="mt-1 text-xs text-fd-muted-foreground">{osModules[m].desc}</p>
            <div className="mt-3 border-t border-fd-border pt-2.5 text-xs">
              {latest ? (
                <>
                  <span className="font-mono text-fd-muted-foreground">{latest.date}</span>
                  <span className="ml-2 text-fd-foreground">{latest.title}</span>
                </>
              ) : (
                <span className="text-fd-muted-foreground">暂无修改</span>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/* ───────────── 修改记录：按模块 / 状态筛选、关键字搜索 ───────────── */
function renderInline(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') ? (
      <code key={i} className="rounded bg-fd-muted px-1 py-0.5 font-mono text-[0.85em]">
        {part.slice(1, -1)}
      </code>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function OsChangeLog() {
  const [module, setModule] = useState<'all' | OsModule>('all');
  // 支持从「模块总览」带 ?module= 跳转过来（静态导出页面，只能在浏览器端读取）
  useEffect(() => {
    const t = setTimeout(() => {
      const m = new URLSearchParams(window.location.search).get('module');
      if (m && m in osModules) setModule(m as OsModule);
    }, 0);
    return () => clearTimeout(t);
  }, []);
  const [status, setStatus] = useState<'all' | OsChangeStatus>('all');
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return osChanges.filter((c) => {
      if (module !== 'all' && c.module !== module) return false;
      if (status !== 'all' && c.status !== status) return false;
      if (!kw) return true;
      const hay = [c.title, c.kernel, c.commit, c.branch, c.mr, ...(c.items ?? []), ...(c.products ?? []).map((p) => p.label)].join(' ').toLowerCase();
      return hay.includes(kw);
    });
  }, [module, status, q]);

  const modules = (Object.keys(osModules) as OsModule[]).filter((m) => osChanges.some((c) => c.module === m));

  return (
    <div className="not-prose my-6">
      {/* 筛选：一行 */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1 rounded-xl border border-fd-border bg-fd-card p-1">
          {[{ id: 'all' as const, label: '全部模块' }, ...modules.map((m) => ({ id: m, label: osModules[m].label }))].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setModule(f.id)}
              className={cn(
                'rounded-lg px-2.5 py-1 text-xs font-medium transition-colors',
                module === f.id ? 'bg-brand/15 text-fd-foreground ring-1 ring-brand/30' : 'text-fd-muted-foreground hover:text-fd-foreground',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as 'all' | OsChangeStatus)}
          className="h-8 rounded-lg border border-fd-border bg-fd-card px-2 text-xs text-fd-foreground"
          aria-label="合入状态"
        >
          <option value="all">全部状态</option>
          {(Object.keys(osChangeStatus) as OsChangeStatus[]).map((s) => (
            <option key={s} value={s}>
              {osChangeStatus[s].label}
            </option>
          ))}
        </select>
        <label className="relative ml-auto">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-fd-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索修改、内核版本、产品…"
            className="h-8 w-56 rounded-lg border border-fd-border bg-fd-card pr-2 pl-8 text-xs text-fd-foreground outline-none placeholder:text-fd-muted-foreground focus:border-brand/50"
          />
        </label>
      </div>
      <p className="mt-2 text-xs text-fd-muted-foreground">共 {list.length} 条</p>

      <ol className="relative mt-4 space-y-3 border-l border-fd-border pl-6">
        {list.map((c) => {
          const st = osChangeStatus[c.status];
          return (
            <li key={c.id} className="relative">
              <span className="absolute top-5 -left-[29px] size-2.5 rounded-full bg-fd-muted-foreground/60 ring-4 ring-fd-background" />
              <div className="rounded-xl border border-fd-border bg-fd-card p-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-fd-muted-foreground">{c.date}</span>
                  <span className="rounded bg-fd-muted px-1.5 py-0.5 text-fd-muted-foreground">{osModules[c.module].label}</span>
                  <span className="rounded bg-fd-muted px-1.5 py-0.5 font-medium text-fd-foreground">{osChangeTypes[c.type]}</span>
                  <span className={cn('rounded-full px-2 py-0.5 font-medium ring-1', st.pill)} title={st.desc}>
                    {st.label}
                  </span>
                  <span className="ml-auto font-mono text-fd-muted-foreground">SylixOS {c.kernel}</span>
                </div>
                <div className="mt-2 font-semibold text-fd-foreground">{c.title}</div>
                {c.items && (
                  <ul className="mt-2 space-y-1 text-sm text-fd-muted-foreground">
                    {c.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-fd-muted-foreground/60" />
                        <span>{renderInline(it)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {(c.commit || c.branch || c.products || c.href) && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-fd-border pt-2.5 text-xs">
                    {c.mr && (
                      <span className="inline-flex items-center gap-1 font-mono text-fd-muted-foreground" title="libsylixos 合并请求">
                        <GitMerge className="size-3.5" /> {c.mr}
                      </span>
                    )}
                    {c.branch && (
                      <span className="inline-flex items-center gap-1 font-mono text-fd-muted-foreground" title="libsylixos 来源分支">
                        <GitBranch className="size-3.5" /> {c.branch}
                      </span>
                    )}
                    {c.commit && (
                      <span className="inline-flex items-center gap-1 font-mono text-fd-muted-foreground">
                        <GitCommitHorizontal className="size-3.5" /> {c.commit}
                      </span>
                    )}
                    {c.products && (
                      <span className="inline-flex flex-wrap items-center gap-1.5 text-fd-muted-foreground">
                        相关产品：
                        {c.products.map((p) => (
                          <Link key={p.label} href={p.href} className="font-medium text-fd-primary hover:underline">
                            {p.label}
                          </Link>
                        ))}
                      </span>
                    )}
                    {c.href && (
                      <Link href={c.href} className="ml-auto inline-flex items-center gap-1 font-semibold text-fd-primary hover:underline">
                        详细说明 <ArrowRight className="size-3.5" />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
        {list.length === 0 && <li className="text-sm text-fd-muted-foreground">没有符合条件的修改记录</li>}
      </ol>
    </div>
  );
}
