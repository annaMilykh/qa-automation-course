# QA Automation Framework

## Project Overview

This project is an automated testing framework
using Playwright and TypeScript.

Application under test: Cypress Real World App.
Base URL: http://localhost:3000

## Project Structure

- src/specs: Playwright test specifications
- src/pages: Page Object Model classes
- src/fixtures: Test fixtures and reusable data
- refs: Application source code references
- .agents/skills: AI agent skills
- scripts: Automation and maintenance scripts
- src/utils: Independent reusable utility functions
- src/pages/index.ts: Centralized exports for Page Objects

## Testing Rules

1. Use TypeScript for all automated tests.
2. Follow the Page Object Model pattern.
3. Keep page locators in Page Objects using getters. Perform test actions and assertions explicitly in test specifications.
4. Store test scenarios in src/specs.
5. Prefer stable Playwright locators, including getByRole() and getByTestId().
Avoid brittle CSS and XPath selectors.
6. Avoid hardcoded waits and XPath selectors.
7. Use Playwright expect() assertions.
8. Keep tests independent and reusable.
9. Store credentials in environment variables, never hardcode them.
10. Use getEnvVar() to access required environment variables.
11. Verify the expected result after each significant test action.

## Application References

1. Review the refs directory before writing tests.
2. Do not invent application behavior or selectors.
3. Use the sync-refs skill to update references
   when it becomes available.
4. Do not modify application source code in refs.

## Code Quality

- Use clear and descriptive names.
- Avoid duplicated code.
- Keep tests readable and maintainable.
- Do not commit secrets, node_modules or reports.
