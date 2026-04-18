/**
 * Playwright Configuration for Team Reuse
 * 
 * This file provides reusable functions for common Playwright tasks
 * Team members can import and use these functions in their own scripts
 */

import { chromium, firefox, webkit } from 'playwright';

/**
 * Fill input and verify
 * @param {Page} page - Playwright page object
 * @param {string} selector - CSS selector for the input
 * @param {string} text - Text to type
 * @returns {Promise<string>} - The value that was entered
 */
async function fillInput(page, selector, text) {
  try {
    await page.waitForSelector(selector, { timeout: 5000 });
    await page.fill(selector, text);
    const value = await page.inputValue(selector);
    console.log(`✓ Filled "${selector}" with "${value}"`);
    return value;
  } catch (error) {
    console.error(`✗ Failed to fill input: ${error.message}`);
    throw error;
  }
}

/**
 * Open page and fill input - All in one
 * @param {string} url - URL to navigate
 * @param {string} selector - CSS selector for input
 * @param {string} text - Text to type
 * @param {string} browserType - 'chromium', 'firefox', or 'webkit'
 */
async function navigateAndFillInput(url, selector, text, browserType = 'chromium') {
  let browser;
  try {
    // Select browser type
    const launchers = { chromium, firefox, webkit };
    const launchFunc = launchers[browserType] || chromium;
    
    browser = await launchFunc.launch({ headless: false }); // Set to false to see browser
    const page = await browser.newPage();

    console.log(`📱 Navigating to ${url}...`);
    await page.goto(url);
    
    console.log(`✍️  Finding and filling input...`);
    await fillInput(page, selector, text);
    
    console.log('✨ Task completed successfully!');
    return page; // Return page in case caller wants to do more

  } catch (error) {
    console.error('✗ Error:', error.message);
    if (browser) await browser.close();
    throw error;
  }
}

/**
 * Take screenshot and close
 */
async function takeScreenshotAndClose(page, filename = 'playwright-screenshot.png') {
  try {
    await page.screenshot({ path: filename });
    console.log(`📸 Screenshot saved: ${filename}`);
  } catch (error) {
    console.error(`✗ Could not save screenshot: ${error.message}`);
  } finally {
    await page.context().browser().close();
  }
}

export {
  fillInput,
  navigateAndFillInput,
  takeScreenshotAndClose,
};
