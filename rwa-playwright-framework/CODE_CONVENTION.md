# Code Conventions

## 1. Naming Conventions

- Use PascalCase for class and type names.
- Use camelCase for methods, functions, variables, and properties.
- File names must reflect their purpose.
- Page Objects: `login.page.ts`.
- Managers: `page.manager.ts`.
- Fixtures: `test.fixtures.ts`.
- Utilities: `envVar.util.ts`.
- Test specifications: `login.spec.ts`.

## 2. Classes and Constructors

- Declare constructors explicitly.
- Declare class fields separately from constructors.
- Do not use TypeScript parameter properties.
- Initialize class fields explicitly using `this`.
- Call the parent constructor using `super()` in derived classes.
- Use appropriate access modifiers.
- Use `readonly` for fields that should not be reassigned.

## 3. Page Object Model

- Page Objects must extend BasePage.
- Keep common page functionality in BasePage.
- Use getters to expose locators.
- Use a shared `navigate()` method without arguments.
- Pass the page URI through the constructor.

## 4. Architecture and Dependencies

- Follow OOP, SOLID, and DRY principles.
- Follow a strict dependency hierarchy.
- Avoid circular dependencies.
- Access Page Objects only through PageManager.
- Use fixtures to initialize PageManager.
- Test specifications and fixtures must not import individual Page Objects directly.
- Page Objects must not depend on PageManager.
- Individual Page Objects must not depend on each other.
- Export only necessary classes through index.ts.
- Utilities must not depend on framework-specific classes.

## 5. Tests

- Keep test scenarios readable and independent.
- Add meaningful assertions after user actions.
- Prefer locator-based interactions over coordinate-based interactions.
  Avoid fixed mouse coordinates and manual element geometry checks unless
  explicitly required by the test scenario or justified by a demonstrated
  limitation of Playwright's built-in actionability checks.
- Use descriptive test names in English.
- Store credentials in environment variables.
- Never hardcode sensitive data.

## 6. Code Review

- Check naming conventions.
- Check constructors and access modifiers.
- Check dependencies between classes.
- Avoid unnecessary code duplication.
- Verify that all tests pass after changes.
