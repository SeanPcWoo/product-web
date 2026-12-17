import type { Metadata } from 'next';
import { ChangelogView } from '@/components/home/changelog-view';

export const metadata: Metadata = { title: '更新日志' };

export default function ChangelogPage() {
  return <ChangelogView />;
}
