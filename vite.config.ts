import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base works at root (/) and GitHub Pages subpaths (/craft-studio-builder/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
