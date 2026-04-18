# Playwright Scripts - Team Reference Guide

## Overview
This folder contains reusable Playwright MCP scripts for automating browser interactions. These scripts help team members quickly test and automate input box interactions and other browser tasks.

## Files Included

### 1. `playwright-input-example.js`
**Standalone script** - Complete example of opening a page and typing in an input box.

**Features:**
- Opens a webpage
- Waits for input box to load
- Types text into the input
- Takes a screenshot for verification
- Includes error handling

**Usage:**
```bash
node playwright-input-example.js
```

**Customization:**
- Change `http://localhost:5173/` to your target URL
- Change `I am using playwright` to your desired text
- Update the selector if using different input

---

### 2. `playwright-utils.js`
**Reusable utility functions** - Import these functions into your own scripts.

**Available Functions:**

#### `fillInput(page, selector, text)`
Fills an input field and returns the entered value.
```javascript
const value = await fillInput(page, 'input[id="myInput"]', 'Hello World');
```

#### `navigateAndFillInput(url, selector, text, browserType)`
One-function solution to navigate and fill input.
```javascript
const page = await navigateAndFillInput(
  'http://localhost:5173/',
  'input[placeholder="Type something"]',
  'My text here',
  'chromium'  // or 'firefox', 'webkit'
);
```

#### `takeScreenshotAndClose(page, filename)`
Takes screenshot and closes browser.
```javascript
await takeScreenshotAndClose(page, 'my-screenshot.png');
```

**Usage in Your Script:**
```javascript
const { navigateAndFillInput, takeScreenshotAndClose } = require('./playwright-utils');

// Your code here...
```

---

### 3. `playwright-examples.js`
**Ready-to-run examples** - Copy and modify these examples for your use cases.

**Includes:**
- Basic usage example
- Custom text example  
- Error handling example

**Usage:**
```bash
node playwright-examples.js
```

Then uncomment the example you want to run in the main function.

---

## Quick Start for Team Members

### Step 1: Choose Your Approach

**Option A - Quick & Simple:**
Use `playwright-input-example.js` - just edit the URL and text.

**Option B - Reusable:**
Use `playwright-utils.js` functions in your own scripts.

**Option C - Learning by Example:**
Copy from `playwright-examples.js` and modify.

### Step 2: Installation (First Time Only)
```bash
npm install playwright
```

### Step 3: Run Your Script
```bash
node your-script-file.js
```

---

## Common Selectors

Use these selectors to find input boxes:

```javascript
// By placeholder text
'input[placeholder="Type something"]'

// By name attribute
'input[name="username"]'

// By ID
'input#myInput'
'#myInput'

// By class
'input.search-box'
'.input-field'

// By type
'input[type="text"]'
'input[type="email"]'

// By aria-label (accessible)
'input[aria-label="Search"]'
```

---

## Customization Examples

### Change URL
```javascript
await navigateAndFillInput(
  'https://your-website.com/page',  // ← Change this
  'input[placeholder="Type something"]',
  'Your text',
  'chromium'
);
```

### Change Input Selector
```javascript
await navigateAndFillInput(
  'http://localhost:5173/',
  'input[name="search"]',  // ← Change this
  'Your text',
  'chromium'
);
```

### Change Text to Type
```javascript
await navigateAndFillInput(
  'http://localhost:5173/',
  'input[placeholder="Type something"]',
  'Your custom text here',  // ← Change this
  'chromium'
);
```

### Use Different Browser
```javascript
await navigateAndFillInput(
  'http://localhost:5173/',
  'input[placeholder="Type something"]',
  'Your text',
  'firefox'  // ← Try 'firefox' or 'webkit'
);
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot find input" | Check selector in browser DevTools (F12) |
| "Timeout waiting for selector" | Make sure URL is correct and loading |
| "Module not found" | Run `npm install playwright` |
| "Port not running" | Make sure dev server is running (`npm run dev`) |

---

## Need More Advanced Features?

**Add more functions to `playwright-utils.js`:**
- Click buttons
- Submit forms
- Wait for elements
- Extract data
- Handle dropdowns

Ask your team lead or check [Playwright Documentation](https://playwright.dev/docs/intro)

---

## Questions?
- Check `playwright-examples.js` for more examples
- Review inline comments in `playwright-utils.js`
- Test selectors using DevTools (F12 in browser)

**Happy testing! 🎭**
