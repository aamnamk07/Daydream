import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative paths so the built page loads from disk inside the desktop app.
  base: './',
  plugins: [react(), tailwindcss()],
})
