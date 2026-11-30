import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // the import used by Code Connect snippets: import { OdsButton } from "@ods/components"
    alias: { '@ods/components': '/src/components/index.ts' },
  },
});
