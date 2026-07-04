# OrangeHRM User Management Automation

This project contains end-to-end UI automation tests for the OrangeHRM User Management module using **Playwright** with **TypeScript**.

It was developed as part of the **AccuKnox QA Trainee Practical Assessment**.

---

## Application Under Test

**URL:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

**Credentials**

- Username: Admin
- Password: admin123

---

## Tech Stack

- Playwright 1.61.1
- TypeScript
- Node.js

---

## Project Structure

```
.
├── pages/
├── tests/
├── test-data/
├── AccuKnox_Manual_Test_Cases.xlsx
├── playwright.config.ts
├── package.json
└── README.md
```

---

## Design Pattern

This project follows the **Page Object Model (POM)** design pattern to improve code readability, reusability, and maintainability.

---

## Automated Test Scenarios

- Login with valid credentials
- Navigate to Admin Module
- Add New User
- Search Newly Created User
- Edit User
- Validate Updated User Details
- Delete User

---

## Manual Test Cases

Manual test cases are included in:

```
AccuKnox_Manual_Test_Cases.xlsx
```

---

## Installation

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run only Chromium:

```bash
npx playwright test --project=chromium
```

Run in headed mode:

```bash
npx playwright test --headed
```

View HTML report:

```bash
npx playwright show-report
```

---

## Notes

- Uses dynamic usernames to avoid duplicate user conflicts.
- Uses meaningful Playwright locators.
- Test data is maintained in `test-data/constants.ts`.
- Follows the Page Object Model (POM).

---

## Author

**Indrajith Venu**