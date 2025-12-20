# dummyjson-api-pw

Automated end-to-end tests for the [DummyJSON](https://dummyjson.com/) mock API using [Playwright](https://playwright.dev/).

## Setup

1. **Clone the repository**:

   ```bash
   git clone https://github.com/mzivanovic89/dummyjson-api-pw.git
   cd dummyjson-api-pw
   ```

2. **Install dependencies**:

   ```bash
   npm ci
   ```

3. **Install Playwright browsers**:

   ```bash
   npx playwright install --with-deps
   ```

4. **Set environment variables**:

   Create a `.env` file in the root of the project (or use your shell environment) to define variables. Use `.env.example` as template.

## Running tests

To run the test suite:

```bash
npm run test
```

## Reporting

After running tests, Playwright automatically generates following reports:

- **HTML Report**: `playwright-report/`
- **Allure**: `allure-results/`

#### HTML Report

HTML report will open in your default browser showing detailed results including steps, traces, and screenshots if there are failing tests. If all tests pass and you still want to view the report, use the following command:

```bash
npx playwright show-report
```

Project is currently configured to only save screenshots and traces for failed tests.
