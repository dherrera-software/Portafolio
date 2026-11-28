import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Cloudflare Pages sirve el sitio en la raíz del dominio; VITE_BASE_PATH es opcional
  // y solo se necesita si se publica bajo una subruta.
  base: process.env.VITE_BASE_PATH || '/',
  build: {
    outDir: 'dist',
  },
})