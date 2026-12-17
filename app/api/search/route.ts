import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const revalidate = false;

// 默认 multilingual 模式使用 Unicode 分词，可直接支持中文检索
export const { staticGET: GET } = createFromSource(source);
