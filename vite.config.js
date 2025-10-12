import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig(({ mode }) => ({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        popup: path.resolve(__dirname, 'src/popup/index.html'),
        tabpanel: path.resolve(__dirname, 'src/tabpanel/index.html'),
        background: path.resolve(__dirname, 'src/background/index.ts'),
        contentScript: path.resolve(__dirname, 'src/contentScript/index.ts')
      },
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]'
      }
    }
  },
  server: {
    watch: {
      usePolling: true
    }
  }
}))
