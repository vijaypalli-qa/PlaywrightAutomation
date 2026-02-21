const { test: base,chromium, expect } = require('@playwright/test');
const allure = require('allure-playwright');

// Custom test with extended fixtures
const baseTest = base.extend({
  browser: async ({}, use) => {
    const browser = await chromium.launch();
    await use(browser);
    await browser.close();
  },

  context: async ({ browser }, use) => {
    const context = await browser.newContext();
    await use(context);
    await context.close();
  },

  page: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page);
    await page.close();
  },

  page: async ({ context }, use, testInfo) => {
    const page = await context.newPage();
    await use(page);
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshot = await page.screenshot();
      await testInfo.attach('Failure Screenshot', {
        body: screenshot,
        contentType: 'image/png',
      });
      console.log(`[BaseTest] Screenshot taken for failed test: ${testInfo.title}`);
    }
    await page.close();
  },
});
module.exports = { test: baseTest, expect };