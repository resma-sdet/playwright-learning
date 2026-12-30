# Playwright API Automation – Automation Exercise

## Overview
This project demonstrates API test automation using Playwright with TypeScript on the [Automation Exercise](https://automationexercise.com/) application.

The objective is to validate REST API endpoints, HTTP responses, response data, and API functionality using Playwright's API testing capabilities.

## Tech Stack
- Playwright
- TypeScript
- Node.js
- Playwright APIRequestContext
- Visual Studio Code
- Git & GitHub

## Framework Design
- Reusable API service classes
- Playwright APIRequestContext
- Centralized Playwright configuration
- API request and response handling
- HTML test reporting

## API Test Scenarios Covered

### Products API
- GET products list API
- POST product search API

## Execution

Run API tests:

```bash
npx playwright test --config=playwright-api-automation-automation-exercise/playwright.config.ts --grep "API"
```

Run HTML report:

```bash
npx playwright show-report playwright-api-automation-automation-exercise/playwright-report
```

## Project Status
Active – Initial API test scenarios implemented and validated.

## Future Enhancements
- Positive and negative API scenarios
- HTTP status code validation
- Response body and schema validation
- Reusable API request methods
- API test data management
- Authentication and authorization testing
- API chaining and end-to-end workflows
- CI/CD integration using GitHub Actions