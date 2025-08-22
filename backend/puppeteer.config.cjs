const {join} = require('path');

/**
 * @type {import("puppeteer").Configuration}
 */
module.exports = {
  // Cache directory for Puppeteer browsers
  cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
  
  // Skip downloading Chromium if system Chrome/Chromium is available
  skipDownload: false,
  
  // Default launch options for Ubuntu 22.04 compatibility
  defaultLaunchOptions: {
    headless: 'new', // Use new headless mode
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-first-run',
      '--no-zygote',
      '--single-process', // For Ubuntu 22.04 compatibility
      '--disable-gpu',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
      '--disable-features=TranslateUI',
      '--disable-ipc-flooding-protection'
    ]
  }
};