const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.js',
  workers: 1,      // easier to follow on video
  retries: 0,      // retries could hide flaky behaviour
  reporter: [['list'], ['html', { open: 'never' }]],

  timeout: 30000,
  expect: {
    timeout: 5000,
  },

  use: {
    baseURL: 'https://www.saucedemo.com',
    video: 'on',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
