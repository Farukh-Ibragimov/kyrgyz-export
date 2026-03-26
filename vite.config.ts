import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@app': '/src/app',
      '@assets': '/src/assets',
      '@modules': '/src/modules',
      '@pages': '/src/pages',
      '@types': '/src/types',
      '@ui': '/src/ui',
      '@utils': '/src/utils',
      '@styles': '/src/app/styles',
      '@shared': '/src/shared',
      '@hooks': '/src/hooks',
    },
  },
  css: {
    modules: {
      localsConvention: 'camelCase',
    },
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@styles/forward.scss" as *;
        `,
      },
    },
  },
});
