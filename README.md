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
- Python
- Node.js

---

## Project Structure

```
.
├── pages/
├── scripts/
├── test-data/
├── tests/
├── AccuKnox_Manual_Test_Cases.xlsx
├── package.json
├── playwright.config.ts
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

## Python Scripts

The project also includes two Python scripts developed for Problem Statement 2.

- **health_checker.py**
  - Checks application availability using HTTP status codes.

- **system_health_monitor.py**
  - Monitors CPU usage, memory usage, disk usage, and running processes.
  - Displays warnings if resource usage exceeds predefined thresholds.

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

Install Python dependency:

```bash
pip3 install psutil
```

---

## Run Tests

Run all Playwright tests:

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

Run the Application Health Checker:

```bash
python3 scripts/health_checker.py
```

Run the System Health Monitoring Script:

```bash
python3 scripts/system_health_monitor.py
```

---

## Notes

- Uses dynamic usernames to avoid duplicate user creation.
- Uses meaningful Playwright locators.
- Test data is maintained in `test-data/constants.ts`.
- Implements the Page Object Model (POM).
- Includes both manual and automated testing deliverables.

---

## Author

**Indrajith Venu**
