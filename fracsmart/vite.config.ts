import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: process.env.VERCEL ? '/' : './',
  build: {
    outDir: process.env.VERCEL ? 'dist' : '../docs',
    emptyOutDir: true,
  },
})