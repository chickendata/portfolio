import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// React CSR SPA — client-side rendered
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
})
