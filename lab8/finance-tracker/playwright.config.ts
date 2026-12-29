import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:5184'
export default defineConfig({
  testDir: './e2e',
  use: { baseURL },
  webServer: { command: 'npm run dev -- --host 127.0.0.1 --port 5184 --strictPort', url: baseURL },
})
