'use client';
import SearchDialog from '@/components/search';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { type ReactNode } from 'react';
import { zhTranslations } from '@/lib/i18n-zh';

export function Provider({ children }: { children: ReactNode }) {
  return (
    <RootProvider
      search={{ SearchDialog }}
      theme={{ defaultTheme: 'dark' }}
      i18n={{ locale: 'zh-CN', translations: zhTranslations }}
    >
      {children}
    </RootProvider>
  );
}
