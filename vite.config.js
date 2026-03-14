import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration — sets up React plugin for JSX transformation
export default defineConfig({
  plugins: [react()],
})
