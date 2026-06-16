import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // This dumps the built HTML/JS/CSS straight into the backend folder
    outDir: '../backend/static',
    emptyOutDir: true,
  }
})