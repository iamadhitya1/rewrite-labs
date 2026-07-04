import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // es2019 ensures esbuild transpiles optional chaining (?.) and nullish coalescing (??)
    // so react-snap's bundled Chromium 69 can execute the output during prerendering
    target: 'es2019',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor':  ['react', 'react-dom'],
          'router':        ['react-router-dom'],
          'motion':        ['framer-motion'],
          'icons':         ['lucide-react'],
          'seo':           ['react-helmet-async'],
        },
      },
    },
  },
})
