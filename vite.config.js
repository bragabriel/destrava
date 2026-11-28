import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: '/destrava/',
  server: {
    host: true, // expõe na rede local pra testar no celular
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Destrava',
        short_name: 'Destrava',
        description: 'Vira a carta, solta o papo.',
        lang: 'pt-BR',
        theme_color: '#1B1314',
        background_color: '#1B1314',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/destrava/',
        scope: '/destrava/',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Inclui as fontes embutidas (woff2) no precache: o app abre offline no bar.
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      },
    }),
  ],
})
