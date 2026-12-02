import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Porta própria: a 5173 tem cache (service worker) de outro projeto neste navegador
    port: 5391,
    strictPort: true,
    open: true,
  },
})
