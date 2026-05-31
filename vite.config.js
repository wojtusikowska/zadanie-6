import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/zadanie-6/', 
  plugins: [
    tailwindcss(),
  ],
})