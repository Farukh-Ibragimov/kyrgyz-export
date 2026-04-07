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
      '@services': '/src/services',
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
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          ui: ['@shared/ui'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  server: {
    port: 3000,
    host: true,
    proxy: {
      '/api': {
        target: 'https://kyrgyz-expo.geekspro.kg',
        changeOrigin: true,
        secure: true,
      },
      '/back_media': {
        target: 'https://kyrgyz-expo.geekspro.kg',
        changeOrigin: true,
        secure: true,
      },
    },
  },
  preview: {
    port: 4173,
    host: true,
  },
});
