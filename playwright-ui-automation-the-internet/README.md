# Playwright UI Automation – The Internet

## Overview
This project demonstrates end-to-end UI test automation using Playwright with TypeScript on [The Internet](https://the-internet.herokuapp.com/) application.

The objective is to practice real-world automation scenarios, reusable Page Object Model (POM) design, locator strategies, browser interactions, and test execution.

## Tech Stack
- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- Git & GitHub

## Framework Design
- Page Object Model (POM)
- Reusable page classes and methods
- Custom Playwright fixtures
- Centralized Playwright configuration
- HTML test reporting

## Test Scenarios Covered
- Login and authentication
- Checkboxes
- Dropdowns
- Data tables and sorting
- JavaScript alerts, confirms and prompts
- Drag and drop
- Dynamic loading
- File upload and download
- Frames and nested frames
- Mouse hover interactions
- Infinite scrolling
- Multiple windows
- Locator handling and element interactions

## Execution

Run all tests:

```bash
npx playwright test --config=playwright-ui-automation-the-internet/playwright.config.ts
```

Run tests in headed mode:

```bash
npx playwright test --config=playwright-ui-automation-the-internet/playwright.config.ts --headed
```

Run HTML report:

```bash
npx playwright show-report playwright-ui-automation-the-internet/playwright-report
```

## Project Status
Active – Test scenarios implemented and validated.

## Future Enhancements
- Expand test coverage
- Add CI/CD integration using GitHub Actions
- Improve test data management
- Enhance framework reusability and reporting