import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './src/tests/e2e',
  fullyParallel: true,
  workers: 1,
  timeout: 60000,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:3107', trace: 'retain-on-failure' },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        channel:
          process.platform === 'win32' && !process.env.CI
            ? 'chrome'
            : undefined,
      },
    },
  ],
  webServer: {
    command: 'npm run start -- --port 3107',
    url: 'http://127.0.0.1:3107',
    reuseExistingServer: false,
    timeout: 120000,
  },
});
