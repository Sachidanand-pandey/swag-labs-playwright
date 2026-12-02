# Swag Labs Playwright E2E Suite

End-to-end Playwright (JS/TS) test suite for [Swag Labs](https://www.saucedemo.com).

## Structure

- `playwright.config.js` — Playwright configuration (`workers: 1`, `retries: 0`, list + HTML reporters, video/screenshot/trace capture)
- `global-setup.js` — Reads all accepted usernames and the shared password directly from the login page into `test-data/users.json`
- `tests/swag-labs.spec.ts` — 7 E2E test cases run for each user (`01 - Sign in` through `07 - Save order confirmation PDF`)

## Setup & Run

```powershell
npm install
npx playwright install chromium

# Run full suite (headless Chromium)
npm test

# Run standard_user only
npm run test:standard

# View HTML report
npm run report
```
