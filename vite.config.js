import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative asset paths, so the build works from any host or sub-path (Vercel serves it at the root).
export default defineConfig({
  plugins: [react()],
  base: './',
})
