// app/selenium.js
const { Builder } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

async function executeSelenium() {
  const chromeOptions = new chrome.Options()
    .addArguments("--headless=new")
    .addArguments("--no-sandbox")
    .addArguments("--disable-dev-shm-usage")
    .addArguments("--window-size=1920,1080");

  chromeOptions.setChromeBinaryPath("/usr/bin/chromium-browser");

  const driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(chromeOptions)
    .build();

  try {
    await driver.get("https://www.youtube.com");
    const source = await driver.getPageSource();
    return source;
  } finally {
    await driver.quit();
  }
}

module.exports = { executeSelenium };
