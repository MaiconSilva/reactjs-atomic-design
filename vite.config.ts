import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    hmr: {
      overlay: true,
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React dependencies - loaded first
          'vendor-core': ['react', 'react-dom'],
          // Routing - loaded on demand
          'vendor-router': ['react-router-dom'],
          // Form handling and validation
          'vendor-forms': ['react-hook-form', 'zod', '@hookform/resolvers'],
          // UI Icons
          'vendor-icons': ['lucide-react'],
        },
        // Optimize chunk file naming for caching
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name || '';
          if (info.endsWith('.css')) {
            return 'assets/styles/[name]-[hash][extname]';
          }
          if (/\.(png|jpe?g|gif|svg|webp|ico)$/.test(info)) {
            return 'assets/images/[name]-[hash][extname]';
          }
          if (/\.(woff2?|ttf|otf|eot)$/.test(info)) {
            return 'assets/fonts/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
    // Use esbuild for fast minification
    minify: 'esbuild',
    // Disable sourcemaps in production for smaller builds
    sourcemap: false,
    // Optimize chunk size
    chunkSizeWarningLimit: 500,
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Optimize assets
    assetsInlineLimit: 4096, // 4KB - inline smaller assets
    // Target modern browsers for smaller bundles
    target: 'es2020',
    // Report compressed sizes
    reportCompressedSize: true,
  },
  // Optimize dependencies pre-bundling
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'react-hook-form',
      'zod',
      '@hookform/resolvers',
      'lucide-react',
    ],
    exclude: [],
  },
  // CSS optimization
  css: {
    devSourcemap: true,
    postcss: './postcss.config.js',
  },
  // Performance hints
  esbuild: {
    // Remove console.log and debugger in production
    drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
    // Target modern JavaScript
    target: 'es2020',
    // Tree shaking
    treeShaking: true,
  },
})
