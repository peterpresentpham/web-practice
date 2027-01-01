import { defineConfig } from '@playwright/test';

const PORT = 4173;

export default defineConfig({
  testDir: './tests/smoke',
  outputDir: './test-reports',
  fullyParallel: true,
  // Uses the installed Google Chrome, so no browser download is needed.
  use: { baseURL: `http://localhost:${PORT}`, channel: 'chrome' },
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    port: PORT,
    reuseExistingServer: false,
  },
});
