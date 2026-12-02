const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

module.exports = async (config) => {
  const baseURL = config.projects[0]?.use?.baseURL || 'https://www.saucedemo.com';

  const dataDir = path.resolve(__dirname, 'test-data');
  const pdfDir = path.resolve(__dirname, 'output', 'pdfs');

  fs.mkdirSync(dataDir, { recursive: true });
  fs.rmSync(pdfDir, { recursive: true, force: true });
  fs.mkdirSync(pdfDir, { recursive: true });

  const browser = await chromium.launch();

  try {
    const page = await browser.newPage();
    await page.goto(baseURL, { waitUntil: 'domcontentloaded' });

    // Read accepted usernames and shared password directly from the login page
    const rawUsernames = await page.locator('#login_credentials').innerText();
    const rawPassword = await page.locator('.login_password').innerText();

    const users = rawUsernames
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.endsWith(':'));

    const passwordLines = rawPassword
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.endsWith(':'));

    const password = passwordLines[0];

    if (users.length === 0 || !password) {
      throw new Error('Could not read login credentials from the Swag Labs login page.');
    }

    const credentialsPath = path.join(dataDir, 'users.json');
    fs.writeFileSync(
      credentialsPath,
      JSON.stringify({ users, password }, null, 2),
      'utf-8'
    );

    console.log(`Loaded ${users.length} users from login page into ${credentialsPath}`);
  } finally {
    await browser.close();
  }
};
