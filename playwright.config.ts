import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const common = {
  ...devices['Desktop Chrome'],
  browserName: 'chromium' as const,
  headless: true,
  trace: 'retain-on-failure' as const,
  screenshot: 'only-on-failure' as const,
  video: 'retain-on-failure' as const
};

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  timeout: 30_000,
  expect: { timeout: 8_000 },
  outputDir: 'test-results',
  projects: [
    {
      name: 'automation-exercise',
      testDir: './automation-exercise/tests',
      use: {
        ...common,
        baseURL: process.env.AUTOMATION_EXERCISE_URL || 'https://automationexercise.com'
      }
    },
    {
      name: 'the-internet',
      testDir: './the-internet/tests',
      use: {
        ...common,
        baseURL: process.env.THE_INTERNET_URL || 'https://the-internet.herokuapp.com'
      }
    }
  ]
});
