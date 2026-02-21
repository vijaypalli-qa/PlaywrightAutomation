const { expect } = require('@playwright/test');
const allure = require("allure-playwright");
const logger = require('../utils/logger');

class BasePage {
  constructor(page) {
    this.page = page;
  }
  

  async navigate(url, expectedStatus = 200) {
    try {
      console.log(`[Step] Navigating to: ${url}`);
      const response = await this.page.goto(url, { waitUntil: 'load', timeout: 30000 });
  
      if (!response) {
        logger.error(`Click failed on ${description || 'element'}: ${err.message}`);
        throw new Error(`Navigation failed: No response from ${url}`);
      }
  
      const status = response.status();
      if (status !== expectedStatus) {
        logger.error(`Unexpected status code: ${status} (expected ${expectedStatus})`)
        throw new Error(`Unexpected status code: ${status} (expected ${expectedStatus})`);
      }
      logger.info(`Navigation to ${url} successful`);
    } catch (err) {
      logger.error(`[Navigation Error] ${err.message}`);
      throw err;
    }
  }
  async click(selector, description = '') {
      try {
        await selector.waitFor({ timeout: 5000 });
        await selector.scrollIntoViewIfNeeded();
        await selector.click({ force: true });
      } catch (err) {
        const screenshot = await this.page.screenshot();
        logger.error(`Click failed on ${description || element}: ${err.message}`);
        throw new Error(err);
      }
  }

  async type(selector, text, description = '') {
    logger.info(`Type into ${description || selector}: '${text}'`)
      try {
        await selector.waitFor({ timeout: 10000 });
        await selector.fill(text);
      } catch (err) {
        const screenshot = await this.page.screenshot();
        await testInfo.attach('Failure Screenshot', {
          body: screenshot,
          contentType: 'image/png',
        });
        logger.error(`Typing failed on ${description || 'field'}: ${err.message}`);
        throw new Error(err);
      }
  }

  async getTitle() {
    return this.page.title();
  }

  async expectTitleToContain(expectedText) {
    logger.info(`Expect title to contain '${expectedText}'`)
      const title = await this.getTitle();
      await expect(title).toContain(expectedText);
  }

  async expectElementToBeVisible(selector, description = '') {
    logger.info(`Check if ${description || selector} is visible`)
      await expect(selector).toBeVisible();
  }

  async expectElementToBeEnabled(selector, description = '') {
    logger.info(`Check if ${description || selector} is visible`)
      await expect(selector).toBeEnabled();
  }

  async getText(selector, description = '') {
    logger.info(`Get text from ${description || selector}`)
    return selector.allTextContents();
  }

  async takeScreenshot(name = 'Screenshot') {
    const buffer = await this.page.screenshot();
    await allure.attachment(name, buffer, 'image/png');
  }
  
  async selectByValue(selector, value, waittime=5000,description = '') {
    try {
      logger.info(`Selecting value '${value}' from ${description || 'dropdown'}`);
      await selector.waitFor({timeout:waittime});
      await selector.selectOption(value);
    } catch (err) {
      const screenshot = await this.page.screenshot();
      logger.error(`Dropdown selection failed: ${err.message}`);
      throw err;
    }
  }
}
module.exports = BasePage;