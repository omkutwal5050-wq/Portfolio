import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const frontendDirectory = dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const rootEnvironment = loadEnv(mode, resolve(frontendDirectory, '..'), '');

  return {
    envDir: '..',
    define: {
      'import.meta.env.VITE_LINKEDIN_URL': JSON.stringify(rootEnvironment.linkedin_URL || ''),
      'import.meta.env.VITE_GITHUB_URL': JSON.stringify(rootEnvironment.Github_URL || ''),
      'import.meta.env.VITE_INSTAGRAM_URL': JSON.stringify(rootEnvironment.Instagram_URL || ''),
      'import.meta.env.VITE_GMAIL': JSON.stringify(rootEnvironment.Gmail || ''),
    },
    server: {
      proxy: {
        '/api': {
          target: `http://localhost:${rootEnvironment.PORT || 5000}`,
          changeOrigin: true,
        },
      },
    },
    plugins: [react(), tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('/node_modules/')) return undefined;
            if (/\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return 'vendor-motion';
            if (id.includes('/node_modules/gsap/')) return 'vendor-gsap';
            if (id.includes('/node_modules/lenis/')) return 'vendor-lenis';
            if (/\/(react|react-dom)\//.test(id)) return 'vendor-react';
            return undefined;
          },
        },
      },
    },
  };
});
