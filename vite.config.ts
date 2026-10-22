import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Rutas absolutas: el sitio vive en la raíz de arquieba.com. Con './' las rutas anidadas
  // como /proyectos/2 buscaban el JS en /proyectos/assets/ y la página no cargaba.
  base: '/',
  build: {
    outDir: 'docs',     // en lugar de 'dist', genera todo en /docs
  },
  plugins: [react()]
})

