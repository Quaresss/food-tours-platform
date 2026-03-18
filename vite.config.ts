import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'url'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/food-tours-platform/' : '/',
  plugins: [vue(), tailwindcss()],
  server: {
    watch: {
      usePolling: true, // нужно для WSL, когда проект на диске Windows
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
