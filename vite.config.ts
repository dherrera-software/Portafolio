import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages publica este repositorio en /Portafolio/; el workflow inyecta
  // VITE_BASE_PATH con el base_path del sitio. En local o dominio raíz se usa '/'.
  base: process.env.VITE_BASE_PATH || '/',
  build: {
    outDir: 'dist',
  },
})