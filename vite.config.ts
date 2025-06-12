import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',           // rutas relativas
  build: {
    outDir: 'docs',     // en lugar de 'dist', genera todo en /docs
  },
  plugins: [react()]
})

