# Playwright Enterprise Framework Learning Journal

---

# Day 1 - Project Initialization & Environment Setup

## Date
08 July 2026

---

# Objective

- Set up the complete development environment for the Playwright Enterprise Automation Framework.
- Understand the tools required before writing any automation code.

---

# Software Installed

- Node.js
- npm
- Git
- Visual Studio Code

---

# Project Name

nopcommerce-automation-framework

---

# Git Setup

### Initialized Git Repository

```bash
git init
```

### Configured Git (Repository Level)

```bash
git config user.name "MD Nawab"
git config user.email "your-email@example.com"
```

### Verified Configuration

```bash
git config --list
```

### Learning

- Difference between Global Git Configuration and Local Git Configuration.
- Local configuration is preferred when working on someone else's laptop.

---

# Node.js Verification

Verified installation.

```bash
node -v
```

Verified npm.

```bash
npm -v
```

Since PowerShell execution policy blocked npm, used:

```bash
npm.cmd -v
```

---

# Git Verification

Verified Git installation.

```bash
git --version
```

---

# Playwright Project Initialization

Created a new Playwright project using TypeScript.

```bash
npm.cmd init playwright@latest
```

Selected:

- TypeScript
- tests folder
- No GitHub Actions
- Install Playwright Browsers

---

# Executed Commands

```bash
node -v
npm -v
npm.cmd -v

git --version
git init

git config user.name
git config user.email
git config --list

npm init -y
npm.cmd init playwright@latest

npx playwright test
```

---

# Issues Faced

## Issue 1

### Problem

PowerShell blocked npm execution.

### Error

```
running scripts is disabled on this system
```

### Workaround

Used

```bash
npm.cmd
```

instead of

```bash
npm
```

---

## Issue 2

### Problem

PowerShell blocked npx execution.

### Error

```
running scripts is disabled on this system
```

### Workaround

Used

```bash
npx.cmd
```

instead of

```bash
npx
```

---

## Issue 3

### Problem

Git was not recognized inside VS Code terminal.

### Cause

PATH was not refreshed after Git installation.

### Solution

Restarted VS Code and verified Git installation.

---

## Issue 4

### Problem

Received

```
fatal: not in a git directory
```

### Cause

Git repository was not initialized.

### Solution

Executed

```bash
git init
```

---

## Issue 5

### Problem

git config --list displayed

```
END
```

### Cause

Git opened the output inside a pager.

### Solution

Pressed

```
q
```

to exit.

---

# Concepts Learned

- Difference between Git and GitHub.
- Difference between Local and Global Git Configuration.
- Why `.gitignore` is generated automatically.
- Purpose of `package.json`.
- Why `package-lock.json` should not be deleted.
- Why `node_modules` should never be committed.
- How Playwright initializes a project.
- Common Windows PowerShell execution policy issues.

---

# Current Project Status

- [x] Node.js Installed
- [x] npm Installed
- [x] Git Installed
- [x] Git Repository Initialized
- [x] Git Configured (Local)
- [x] Playwright Installed
- [x] TypeScript Configured
- [x] Playwright Browsers Installed
- [x] Sample Tests Executed Successfully

---

# Folder Structure Created

```
nopcommerce-automation-framework
│
├── tests
├── node_modules
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

---

# Next Day Plan

- Remove sample Playwright test.
- Design enterprise folder structure.
- Configure `playwright.config.ts`.
- Create `.env` and `.env.example`.
- Install additional project dependencies.
- Make the first meaningful Git commit.

---

# Key Takeaways

- Always verify installations before starting development.
- Configure Git locally when using a shared computer.
- Understand the purpose of generated files before modifying them.
- Resolve environment issues before writing automation code.