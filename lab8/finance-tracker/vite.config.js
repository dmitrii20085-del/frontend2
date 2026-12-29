import { configureServer } from './server.js'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), { name: 'transactions', configureServer }],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
})
