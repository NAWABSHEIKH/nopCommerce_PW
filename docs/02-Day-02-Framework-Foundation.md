# Day 2 - Framework Foundation

## Date
11 July 2026

---

# Objective

Build the initial architecture of the Playwright Enterprise Framework.

---

# Tasks Completed

## 1. Project Structure

Created a scalable folder structure.

```
src
├── api
├── components
├── config
├── constants
├── core
├── data
├── fixtures
├── helpers
├── pages
├── types
└── utils

tests
├── smoke
├── regression
├── e2e
└── api
```

---

## 2. Environment Configuration

Created:

- .env
- .env.example
- src/config/env.ts

Installed:

```bash
npm install -D dotenv
```

Configured environment variables:

- BASE_URL
- BROWSER
- HEADLESS
- USERNAME
- PASSWORD
- TIMEOUT

---

## 3. Playwright Configuration

Updated `playwright.config.ts`.

Added:

- Base URL from environment
- Timeout configuration
- HTML Reporter
- Screenshot on failure
- Video on failure
- Trace on failure
- Headless mode from `.env`

---

## 4. Framework Architecture Decision

Selected **Component-Based Page Object Model (Component POM)**.

Architecture:

```
Tests
    ↓
Pages
    ↓
Components
    ↓
BasePage
    ↓
Playwright
```

Reason:

- Better code reuse
- Easier maintenance
- Separation of responsibilities
- Enterprise-friendly design

---

## 5. Created BasePage

Location:

```
src/core/BasePage.ts
```

Current methods:

- click()
- fill()
- hover()
- getText()
- isVisible()

---

# Concepts Learned

- Difference between Page Objects and Components.
- Why reusable UI sections should become Components.
- Why BasePage should contain common browser actions.
- Importance of environment variables.
- Playwright auto-waiting.
- Promise<void>
- Promise<string | null>
- protected
- readonly
- constructor injection

---

# Folder Responsibilities

| Folder | Responsibility |
|----------|---------------|
| core | Framework base classes |
| pages | Page Objects |
| components | Reusable UI components |
| config | Environment configuration |
| helpers | Business helper methods |
| utils | Generic utility methods |
| data | Test data |
| fixtures | Playwright fixtures |
| constants | Project constants |

---

# Challenges Faced

- Understanding Component-Based POM.
- Understanding why BasePage should be created before Page Objects.
- Understanding async methods and return types.

---

# Next Session Plan

- Create Header Component.
- Implement reusable header locators.
- Create Header actions.
- Create HomePage.
- Build first business flow.

---

# Key Learnings

- Do not hardcode configurable values.
- Keep framework code separate from test code.
- Reuse components instead of duplicating locators.
- Build reusable abstractions incrementally instead of writing everything upfront.



# Framework Decisions

## Decision 1

Use Component-Based POM instead of Traditional POM.

Reason:
- Header is reused across multiple pages.
- Reduces locator duplication.
- Easier maintenance.

---

## Decision 2

Create BasePage before any Page Object.

Reason:
- Common methods should be implemented once.
- Avoid duplicate Playwright wrapper methods.

---

## Decision 3

Use .env for configuration.

Reason:
- Environment-independent execution.
- Easier CI/CD integration.