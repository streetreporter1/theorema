import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/theorema/', // È fondamentale che sia esattamente così
  server: {
    port: 5173,
    host: true
  }
})