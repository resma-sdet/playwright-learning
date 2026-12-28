# Playwright Learning – Two Complete Practice Projects

This repository contains two independent Playwright + TypeScript projects:
- `automation-exercise/` – UI and API practice against Automation Exercise.
- `the-internet/` – UI interaction practice against The Internet.

## Requirements
- Node.js 20 or later
- npm
- Chromium (installed through Playwright)

## Setup
```bash
npm install
npx playwright install chromium
cp .env.example .env
```

## Run all tests
```bash
npm test
```

## Run one project
```bash
npm run test:exercise
npm run test:internet
```

Each subproject has its own `playwright.config.ts`. Run from its directory for its local config:
```bash
cd automation-exercise
npx playwright test
```
or
```bash
cd the-internet
npx playwright test
```

## Reports and debugging
```bash
npx playwright show-report
npx playwright test --headed
npx playwright test --debug
npx playwright test --ui
```
Traces, screenshots, videos and HTML reports are generated on test runs according to each config.

## Architecture
- `pages/`: Page Object Model classes; locators and page actions live here.
- `fixtures/`: reusable typed fixtures that provide page objects.
- `tests/`: readable test scenarios.
- `test-data/`: test credentials and user data.
- `utils/`: reusable helpers.
- `api/`: API client wrappers and API tests (Automation Exercise).

## Notes
- These are live public demo websites. Availability, content, and selectors can change.
- The Automation Exercise registration test creates and then deletes a unique account.
- The duplicate-email test uses a commonly used demo address and may behave differently if the site data changes.
- Do not use real personal information or production credentials on public demo sites.
- The Internet login credentials are published by the demo site itself (`tomsmith` / `SuperSecretPassword!`).
- For a focused run, use `npx playwright test tests/auth.spec.ts` from the relevant project folder.

## Git Learning

This project is connected to GitHub.

Currently practising:
- Git initialization
- Git commits
- Branch creation
- Branch switching
- Push and pull
- Pull requests