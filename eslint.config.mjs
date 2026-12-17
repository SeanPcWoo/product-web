import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = defineConfig([
  ...nextVitals,
  // components/ui 为 Magic UI 上游组件（shadcn 注册表拷贝），保持原样便于后续同步更新
  {
    files: ['components/ui/**'],
    rules: { 'react-hooks/set-state-in-effect': 'off' },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    '.source/**',
  ]),
]);

export default eslintConfig;
