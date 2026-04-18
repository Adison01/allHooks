/**
 * Playwright MCP - Reusable Input Box Example
 * 
 * This script demonstrates how to:
 * 1. Open a webpage using Playwright
 * 2. Find an input box
 * 3. Type text into it
 * 
 * Usage:
 * - Update the URL and text as needed for your use case
 * - Use this as a template for team members
 */

import { chromium } from 'playwright';

async function typeInInputBox() {
  // Launch browser
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // Navigate to the URL
    await page.goto('http://localhost:5173/');
    
    console.log('✓ Page loaded successfully');

    // Wait for the input box to be visible
    await page.waitForSelector('input[placeholder="Type something"]', { timeout: 5000 });
    
    console.log('✓ Input box found');

    // Type text into the input box
    await page.fill('input[placeholder="Type something"]', 'I am using playwright');
    
    console.log('✓ Text typed into input box');

    // Optional: Take a screenshot to verify
    await page.screenshot({ path: 'screenshot.png' });
    console.log('✓ Screenshot saved as screenshot.png');

    // Optional: Get the input value to verify
    const inputValue = await page.inputValue('input[placeholder="Type something"]');
    console.log(`✓ Input value verified: "${inputValue}"`);

  } catch (error) {
    console.error('✗ Error:', error.message);
  } finally {
    // Close browser
    await browser.close();
    console.log('✓ Browser closed');
  }
}

// Run the function
(async () => {
  await typeInInputBox();
})();
