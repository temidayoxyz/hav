import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/hav/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        menu: resolve(__dirname, 'menu.html'),
        story: resolve(__dirname, 'story.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
