import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: 'http://localhost:5199',
    browserName: 'chromium',
    viewport: { width: 1200, height: 800 },
  },
  webServer: {
    command: 'vite --port 5199 --strictPort',
    url: 'http://localhost:5199',
    reuseExistingServer: false,
  },
})
