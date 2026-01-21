import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  // Build Configuration - إخفاء الكود المصدري
  build: {
    sourcemap: false, // تعطيل Source Maps (مهم جداً!)
    minify: 'terser', // استخدام Terser لتصغير وتشويش الكود
    terserOptions: {
      compress: {
        drop_console: true, // حذف console.log من الإنتاج
        drop_debugger: true, // حذف debugger
        pure_funcs: ['console.log', 'console.info', 'console.debug'], // حذف console functions
      },
      mangle: {
        toplevel: true, // تشويش أسماء المتغيرات على مستوى الملف
      },
      format: {
        comments: false, // حذف جميع التعليقات
      },
    },
    rollupOptions: {
      output: {
        // تشويش أسماء الملفات
        manualChunks: undefined,
        chunkFileNames: 'assets/[hash].js',
        entryFileNames: 'assets/[hash].js',
        assetFileNames: 'assets/[hash].[ext]',
      },
    },
  },
  
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['vite.svg'],
      manifest: {
        name: 'نظام إدارة الغياب المدرسي',
        short_name: 'إدارة الغياب',
        description: 'نظام شامل لإدارة غياب الطلاب وتسجيل الحضور',
        theme_color: '#7786B1',
        background_color: '#EFF0F5',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        dir: 'rtl',
        lang: 'ar',
        icons: [
          {
            src: '/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      },
      devOptions: {
        enabled: true
      }
    })
  ],
})
