// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file (based on TEST_ENV)
dotenv.config({ path: path.resolve(__dirname, `.env.${process.env.TEST_ENV || 'xe04'}`) });

const ENV = process.env.TEST_ENV || 'xe04';  // Default to 'stage' if not set

// Function to return the base URL for each environment
function getBaseUrl(env) {
  switch (env) {
    case 'XE04':
      return process.env.BASE_URL || 'https://wwwxe04aws.ucp.apple.com';  // Fallback if BASE_URL is not in .env
    case 'XE03':
      return process.env.BASE_URL || 'https://wwwxe03aws.ucp.apple.com';
    case 'CE04':
      return process.env.BASE_URL || 'https://wwwce04aws.ucp.apple.com';
    case 'CE03':
      return process.env.BASE_URL || 'https://wwwce03aws.ucp.apple.com';
    default:
      return process.env.BASE_URL || 'https://wwwce04aws.ucp.apple.com';
  }
}

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',  // Your tests directory
  timeout: 120 * 1000,  // Global timeout for tests
  expect: {
    timeout: 20000,  // Timeout for expectations
  },
  testMatch: /.*(test|spec)\.(js|ts|mjs)/,  // Match test files
  retries: ENV === 'xe04' ? 2 : 0,  // Retry logic based on environment

  fullyParallel: true,  // Run tests in parallel
  forbidOnly: !!process.env.CI,  // Fail on accidentally using `test.only` in CI
  workers: process.env.CI ? 1 : undefined,  // Single worker in CI for stability

  reporter: [
    ['line'],  // Simple line reporter
    ['allure-playwright', {
      outputFolder: 'allure-results',  // Where to store Allure reports
      suiteTitle: `E2E Tests - ${ENV.toUpperCase()}`,  // Suite title with environment
    }],
  ],

  use: {
    baseURL: getBaseUrl(ENV),  // Dynamically get the base URL based on environment
    trace: 'retain-on-failure',  // Collect trace on failure
    viewport: { width: 1280, height: 720 },
    actionTimeout: 50000,  // Timeout for actions like `click()`, `fill()`, etc.
    navigationTimeout: 90000,  // Timeout for page navigation
    headless: process.env.HEADLESS === 'true',  // Run in headless mode based on env variable
    slowMo: process.env.DEBUG === 'true' ? 1000 : 0,  // Slow down actions if debugging
    video: 'on',  // Record videos of tests
    videoDir: 'videos/',  // Directory to store videos
    videoSize: { width: 1280, height: 720 },  // Video resolution
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Add more projects here if needed (e.g., Firefox, Safari)
  ],
});
