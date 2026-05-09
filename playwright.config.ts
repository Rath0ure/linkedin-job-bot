import { defineConfig, devices } from '@playwright/test';
import { config as botConfig } from './src/config/config';

export default defineConfig({
  testDir: './src/tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // LinkedIn might flag multiple concurrent sessions
  reporter: 'html',
  use: {
    baseURL: botConfig.linkedinUrl,
    trace: 'on-first-retry',
    headless: false, // Better for debugging automation
    viewport: { width: 1280, height: 720 },
  },

  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        storageState: botConfig.authFile,
      },
      dependencies: ['setup'],
    },
  ],
});
