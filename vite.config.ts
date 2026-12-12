import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// Export Lovable du site commercial : les imports next/* des composants repris
// tels quels sont redirigés vers de petits shims (src/shims/*), sans toucher au code d'origine.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  resolve: {
    alias: [
      { find: /^next\/link$/, replacement: fileURLToPath(new URL('./src/shims/next-link.tsx', import.meta.url)) },
      { find: /^next\/navigation$/, replacement: fileURLToPath(new URL('./src/shims/next-navigation.ts', import.meta.url)) },
      { find: /^next\/image$/, replacement: fileURLToPath(new URL('./src/shims/next-image.tsx', import.meta.url)) },
      { find: /^@\//, replacement: fileURLToPath(new URL('./src', import.meta.url)) + '/' },
    ],
  },
});
