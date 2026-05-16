import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  root: 'dev',
  publicDir: '../public',
  build: {
    outDir: '../',
    emptyOutDir: false,
  },
})
