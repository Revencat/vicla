import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rolldownOptions: {
      // Dos entradas: la web corporativa (index.html) y la app de demostración (app.html).
      input: {
        main: 'index.html',
        app: 'app.html',
      },
      output: {
        // Separa las librerías grandes en chunks propios para mejorar el caché
        codeSplitting: {
          groups: [
            {
              name: 'motion',
              test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/,
              priority: 3,
            },
            {
              name: 'icons',
              test: /node_modules[\\/]lucide-react[\\/]/,
              priority: 2,
            },
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 1,
            },
          ],
        },
      },
    },
  },
})
