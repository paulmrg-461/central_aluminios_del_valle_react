import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  fullyParallel: true,
  workers: 4,
  retries: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4177',
    // Usa el Google Chrome del sistema (sin descargar navegadores).
    channel: 'chrome',
  },
  webServer: {
    command: './node_modules/.bin/vite preview --port 4177 --strictPort',
    port: 4177,
    reuseExistingServer: true,
  },
});
