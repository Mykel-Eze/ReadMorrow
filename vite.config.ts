/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [react(), VitePWA({
    registerType: 'prompt',
    includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png'],
    manifest: {
      name: 'ReadMorrow - A plan for the pages ahead.', short_name: 'ReadMorrow',
      description: 'A local-first, verifiable reading-planning agent.',
      theme_color: '#0C1930', background_color: '#0C1930', display: 'standalone',
      orientation: 'portrait', start_url: '/', scope: '/', categories: ['education', 'productivity', 'books'],
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff,woff2,json}'], runtimeCaching: [{ urlPattern: ({ sameOrigin }) => sameOrigin, handler: 'StaleWhileRevalidate', options: { cacheName: 'readmorrow-shell' } }] },
  })],
  test: { globals: true, environment: 'jsdom', setupFiles: ['./src/test/setup.ts'], css: true, include: ['src/**/*.{test,spec}.{ts,tsx}'] },
});
