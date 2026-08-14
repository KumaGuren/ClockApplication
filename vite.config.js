import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite' //tailwindcss plugin
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(), //tailwindcss plugin
    react(),
  ],
})
