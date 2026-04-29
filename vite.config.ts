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
    target: 'es2015',
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // React ecosystem
          if (id.includes('react') || id.includes('react-dom')) {
            return 'react-vendor';
          }
          // Router
          if (id.includes('react-router')) {
            return 'router';
          }
          // React Query
          if (id.includes('@tanstack/react-query')) {
            return 'query';
          }
          // UI components and styling
          if (id.includes('@shared/ui') || id.includes('lucide-react')) {
            return 'ui';
          }
          // Form handling
          if (id.includes('react-hook-form') || id.includes('@hookform')) {
            return 'forms';
          }
          // Utilities
          if (id.includes('axios') || id.includes('classnames') || id.includes('clsx')) {
            return 'utils';
          }
          // i18n
          if (id.includes('i18next')) {
            return 'i18n';
          }
          // Swiper
          if (id.includes('swiper')) {
            return 'swiper';
          }
          // Other node_modules
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name?.split('.') || [];
          const extType = info[info.length - 1];
          if (/\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/i.test(assetInfo.name || '')) {
            return 'assets/media/[name]-[hash].[ext]';
          }
          if (/(png|jpe?g|gif|svg|webp|avif)(\?.*)?$/i.test(assetInfo.name || '')) {
            return 'assets/images/[name]-[hash].[ext]';
          }
          if (/.css$/i.test(assetInfo.name || '')) {
            return 'assets/css/[name]-[hash].[ext]';
          }
          return 'assets/[name]-[hash].[ext]';
        },
      },
    },
    chunkSizeWarningLimit: 1000,
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  server: {
    port: 3000,
    host: true,
    hmr: {
      overlay: false,
    },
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
