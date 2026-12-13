import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';

export default defineConfig({
  plugins: [
    { ...mdx({ providerImportSource: '@mdx-js/react', remarkPlugins: [remarkGfm] }), enforce: 'pre' },
    react(),
  ],
  base: '/megaphone-website/',
});
