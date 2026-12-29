import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.REMOTE_BASE_URL ?? 'https://opensource-demo.orangehrmlive.com';
const url = new URL(baseURL);
if (!['https:', 'http:'].includes(url.protocol)) {
  throw new Error('REMOTE_BASE_URL debe usar http o https');
}

export default defineConfig({
  testDir: './tests/remote',
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: url.origin,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    navigationTimeout: 30_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
