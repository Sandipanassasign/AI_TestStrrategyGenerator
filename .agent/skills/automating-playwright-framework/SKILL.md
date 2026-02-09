---
name: automating-playwright-framework
description: Generates a complete, production-ready Playwright automation framework in Playwright/Typescript. Includes Page Object Model (POM) architecture, custom reporters, and adherence to creating robust automation guidelines. Use when the user wants to scaffold a new testing project, sets up a framework "from scratch", or requests a specific domain automation setup.
---
# Playwright Automation Framework Generator

## When to use this skill
- When the user wants to scaffold a new testing project.
- When the user sets up a framework "from scratch".
- When the user requests a specific domain automation setup.

## Workflow
1.  **Project Initialization**: 
    -   Create a new directory for the project.
    -   Initialize a new Node.js project (`npm init -y`).
    -   Install Playwright (`npm init playwright@latest`).
    -   Configure `playwright.config.ts` for parallel execution, retries, and reporting.

2.  **Architecture Setup**:
    -   **Page Object Model (POM)**: Create a `pages/` directory. Generate base page classes and specific page objects for the requested domain/application.
    -   **Tests**: Create a `tests/` directory. Generate spec files that use the POM classes.
    -   **Utils**: Create a `utils/` directory for helper functions (e.g., test data generation, custom assertions).
    -   **Fixtures**: Create a `fixtures/` directory to extend Playwright's test runner with custom fixtures (e.g., logging in before each test).

3.  **Code Generation**:
    -   Generate robust, readable TypeScript code.
    -   Use strict typing and async/await patterns.
    -   Include comments explaining the purpose of each file and class.

4.  **Reporting & CI/CD**:
    -   Configure standard HTML reporter.
    -   Optionally, set up a GitHub Actions workflow file (`.github/workflows/playwright.yml`) for continuous integration.

5.  **Validation**:
    -   Run a sample test to ensure the setup is working correctly (`npx playwright test`).

## Instructions
-   **Language**: Strictly use **TypeScript**.
-   **Structure**: Follow the standard Playwright directory structure.
-   **Locators**: Prioritize user-facing attributes (e.g., `getByRole`, `getByText`) over CSS/XPath selectors.
-   **Assertions**: Use Playwright's built-in assertions (`expect`).
-   **Waits**: Avoid hardcoded waits (`waitForTimeout`). Rely on auto-waiting and web-first assertions.

## Resources
-   [Playwright Documentation](https://playwright.dev/)
-   [Best Practices](https://playwright.dev/docs/best-practices)
