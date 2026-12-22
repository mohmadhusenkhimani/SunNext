
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const reactPath = fileURLToPath(
  new URL('./node_modules/react', import.meta.url)
);

const routerPath = fileURLToPath(
  new URL('./node_modules/react-router-dom', import.meta.url)
);

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: [
      {
        find: /^react$/,
        replacement: reactPath
      },
      {
        find: /^react-router-dom$/,
        replacement: routerPath
      }
    ],
    dedupe: ['react', 'react-dom', 'react-router-dom']
  }
});
