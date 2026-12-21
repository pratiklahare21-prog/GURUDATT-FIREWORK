import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' makes the build deployable on any host or sub-folder.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
