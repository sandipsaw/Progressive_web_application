import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {VitePWA} from 'vite-plugin-pwa'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), VitePWA({
    manifest: {
      name: "School of Dreamway",
      short_name: "SOD",
      description: "this is not just a school it is the Dream of every student to spend their childhood time in a school and make so much friend",
      theme_color: "#ff0000",
      icons: [
        {
          "src": "icons/Dream_Ever-48x48.png",
          "sizes": "48x48",
          "type": "image/png"
        },
        {
          "src": "icons/Dream_Ever-72x72.png",
          "sizes": "72x72",
          "type": "image/png"
        },
        {
          "src": "icons/Dream_Ever-96x96.png",
          "sizes": "96x96",
          "type": "image/png"
        },
        {
          "src": "icons/Dream_Ever-128x128.png",
          "sizes": "128x128",
          "type": "image/png"
        },
        {
          "src": "icons/Dream_Ever-144x144.png",
          "sizes": "144x144",
          "type": "image/png"
        },
        {
          "src": "icons/Dream_Ever-152x152.png",
          "sizes": "152x152",
          "type": "image/png"
        },
        {
          "src": "icons/Dream_Ever-192x192.png",
          "sizes": "192x192",
          "type": "image/png"
        },
        {
          "src": "icons/Dream_Ever-256x256.png",
          "sizes": "256x256",
          "type": "image/png"
        },
        {
          "src": "icons/Dream_Ever-384x384.png",
          "sizes": "384x384",
          "type": "image/png"
        },
        {
          "src": "icons/Dream_Ever-512x512.png",
          "sizes": "512x512",
          "type": "image/png"
        }
      ],
      start_url:".",
      display:"standalone",
    },
    workbox:{
      runtimeCaching:{
        URLPattern:"*",
        handler:"CacheFirst",
      }
    },
    registerType:'autoUpdate'
  })],
})
