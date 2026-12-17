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
- src/utils: Independent reusable utility functions
- src/pages/index.ts: Public export of PageManager
- refs: Application source code references
- .agents/skills: AI agent skills
  - sync-refs: synchronize application reference sources
  - test-plan: prepare risk-based test plans before implementation
- scripts: Automation and maintenance scripts
- CODE_CONVENTION.md: Project coding standards

## Code Conventions

- Read CODE_CONVENTION.md before generating,
  modifying, or reviewing code.
- Follow all coding standards defined in
  CODE_CONVENTION.md.
- Verify compliance with these standards during
  code review.

## Testing Rules

1. Use TypeScript for all automated tests.
2. Follow the Page Object Model pattern.
3. Keep page locators in Page Objects using getters.
4. Perform test actions and assertions explicitly
   in test specifications.
5. Store test scenarios in src/specs.
6. Prefer stable Playwright locators, including
   getByRole() and getByTestId().
7. Avoid hardcoded waits and brittle CSS
   and XPath selectors.
8. Use Playwright expect() assertions.
9. Keep tests independent and reusable.
10. Store credentials in environment variables,
    never hardcode them.
11. Use getEnvVar() to access required
    environment variables.
12. Verify the expected result after each
    significant test action.
13. Access Page Objects through PageManager.
14. Use navigate() without arguments
    to open pages.
15. Before creating or reviewing test coverage,
    use the test-plan skill for test planning and
    sync-refs for application references.
16. Before test-plan approval, project research,
    reference synchronization, and other agreed
    preparatory actions are allowed. Test implementation
    and unapproved file changes are prohibited.
17. Do not expand API testing, network interception,
    or cookie/session coverage beyond the approved scope.
    Obtain approval before changing that scope.
18. Critically evaluate user proposals and requirements.
    Explain disagreement and offer an alternative solution
    instead of merely rejecting it.
19. Distinguish source-code concerns from confirmed defects.
    For suspected UI issues, provide reproduction steps,
    runtime verification steps, and relevant source locations.
20. If a repeated AI error reveals a process gap, propose
    a permanent instruction or skill update. Do not change
    instructions or project files until that proposal is
    explicitly approved.

## Application References

1. Review the refs directory before writing tests.
2. Do not invent application behavior or selectors.
3. Use the sync-refs skill located at
   .agents/skills/sync-refs/SKILL.md
   to update references before writing or reviewing tests.
4. Do not modify application source code in refs.

## Code Quality

- Follow the rules defined in CODE_CONVENTION.md.
- Declare class fields and constructors explicitly.
- Do not use TypeScript parameter properties.
- Keep shared page functionality in BasePage.
- Initialize Page Objects through PageManager.
- Do not import test specifications into Page Objects.
- Do not import Page Objects or fixtures into utilities.
- Use test.describe() to group related tests.
- Use test.step() to describe logical test actions.
- Use type guards to validate environment variables.
- Do not commit .env, .env.local, node_modules,
  test-results, playwright-report, or refs.
- Run affected tests after modifying the framework.
- Report failed tests and TypeScript errors.
