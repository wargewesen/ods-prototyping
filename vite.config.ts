import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // the imports used by Code Connect snippets: import { OdsButton } from "@ods/components"
    // (v1) or "@ods/components/v2" (v2). Exact-match regexes, so neither alias swallows the other.
    alias: [
      { find: /^@ods\/components\/v2$/, replacement: '/src/components/v2.ts' },
      { find: /^@ods\/components$/, replacement: '/src/components/index.ts' },
    ],
  },
});
