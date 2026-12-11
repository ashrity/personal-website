import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // served from https://ashrity.github.io/personal-website/
  base: '/personal-website/',
  plugins: [react()],
})
