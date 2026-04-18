/**
 * QUICK START - Using Playwright Utils
 * 
 * Simple example for team members to get started quickly
 * Just copy and modify the URLs and text as needed
 */

import { navigateAndFillInput, takeScreenshotAndClose } from './playwright-utils.js';

async function example1_BasicUsage() {
  console.log('\n🚀 Example 1: Basic Usage\n');
  
  const page = await navigateAndFillInput(
    'http://localhost:5173/',                          // URL
    'input[placeholder="Type something"]',             // Input selector
    'I am using playwright',                           // Text to type
    'chromium'                                         // Browser type
  );
  
  // Optional: Take screenshot before closing
  await takeScreenshotAndClose(page, 'example1-result.png');
}

async function example2_CustomText() {
  console.log('\n🚀 Example 2: With Custom Text\n');
  
  const page = await navigateAndFillInput(
    'http://localhost:5173/',
    'input[placeholder="Search items..."]',  // Different input
    'Search for pokemon',
    'chromium'
  );
  
  await takeScreenshotAndClose(page, 'example2-result.png');
}

async function example3_WithErrorHandling() {
  console.log('\n🚀 Example 3: With Error Handling\n');
  
  try {
    const page = await navigateAndFillInput(
      'http://localhost:5173/',
      'input[placeholder="Enter your name:"]',
      'Your Name Here',
      'chromium'
    );
    
    await takeScreenshotAndClose(page);
  } catch (error) {
    console.error('❌ Example failed:', error.message);
    console.log('Tip: Make sure the URL is running and selector is correct');
  }
}

// Run examples
(async () => {
  try {
    // Uncomment the example you want to run:
    await example1_BasicUsage();
    // await example2_CustomText();
    // await example3_WithErrorHandling();
    
    console.log('\n✅ All examples completed!\n');
  } catch (error) {
    console.error('Script error:', error);
  }
})();
