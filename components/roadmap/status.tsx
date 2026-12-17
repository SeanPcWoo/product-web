import { cn } from '@/lib/utils';
import type { RoadmapStatus } from '@/lib/data/roadmap';

/**
 * 状态的视觉编码：颜色 + 填充样式双重编码（实心 / 描边 / 虚线），
 * 保证色觉障碍或打印时仍可区分。文字一律使用文本色，不使用状态色。
 */
export const barStyle: Record<RoadmapStatus, string> = {
  'in-progress': 'bg-rm-progress/20 border border-rm-progress/70',
  planned: 'bg-rm-planned/15 border-[1.5px] border-rm-planned',
  exploring: 'bg-rm-explore/10 border-[1.5px] border-dashed border-rm-explore',
  done: 'bg-fd-muted-foreground/25 border border-fd-muted-foreground/40',
};

const swatchStyle: Record<RoadmapStatus, string> = {
  'in-progress': 'bg-rm-progress border border-rm-progress',
  planned: 'bg-rm-planned/25 border-[1.5px] border-rm-planned',
  exploring: 'bg-rm-explore/10 border-[1.5px] border-dashed border-rm-explore',
  done: 'bg-fd-muted-foreground/40 border border-fd-muted-foreground/50',
};

export function StatusSwatch({ status, className }: { status: RoadmapStatus; className?: string }) {
  return <span aria-hidden className={cn('inline-block h-2.5 w-4 shrink-0 rounded-[3px]', swatchStyle[status], className)} />;
}
