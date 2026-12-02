# Playwright CI Demo

Portfolio project by **Abishek Murugan** — smoke test suite with **page objects**, **TypeScript**, and **GitHub Actions**.

Tests run against the public [SauceDemo](https://www.saucedemo.com) training site (no credentials required beyond demo users).

## What this demonstrates

- Playwright E2E smoke tests (login, cart, sort, logout)
- Page Object Model (`pages/`)
- CI on every push (Chromium, retries, HTML report artifact)
- Failure artifacts: screenshot, video, trace on retry

## Run locally

```bash
npm install
npx playwright install chromium
npm test
npm run report   # open HTML report
```

## Structure

```
pages/          # LoginPage, InventoryPage
tests/          # smoke.spec.ts
.github/        # Actions workflow
```

## Freelance

I build similar suites for client apps with Jenkins or GitHub Actions integration.  
**GitHub:** https://github.com/abishek-hh/playwright-ci-demo  

Contact: muruganabishek02@gmail.com

## License

MIT — demo tests only; SauceDemo is property of Sauce Labs.