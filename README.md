# 🎭 Advance Playwright Framework

A production-ready Playwright test automation framework built for [The Testing Academy](https://thetestingacademy.com), featuring a Page Object Model architecture, Winston-based logging, Faker-backed test data generation, and a custom live-updating HTML reporter.

---

## 📂 Project Structure

```
AdvancePlaywrightFramework/
├── playwright.config.ts          # Master config — reporters, timeouts, base URL, projects
├── tsconfig.json                 # TypeScript config with @pages/*, @utils/* path aliases
├── package.json
│
├── src/
│   ├── pages/                    # Page Object Model (POM)
│   │   ├── BasePage.ts           # Abstract base — provides page, el, log
│   │   ├── LoginPage.ts          # TTACart login screen
│   │   ├── InventoryPage.ts      # Product listing page
│   │   ├── ItemDetailPage.ts     # Individual item view
│   │   ├── CartPage.ts           # Shopping cart
│   │   ├── CheckoutStepOnePage.ts # Checkout — contact info
│   │   ├── CheckoutStepTwoPage.ts # Checkout — review & payment
│   │   └── CheckoutCompletePage.ts # Order confirmation
│   │
│   ├── tests/                    # Test specs
│   │   ├── Login/
│   │   │   └── login.spec.ts     # Login flow test (valid credentials, @p0)
│   │   ├── End2End/
│   │   │   ├── e2e_checkout.spec.ts        # Full checkout flow (cart → checkout → complete)
│   │   │   ├── e2e-checkout_new_fixture.spec.ts  # Fixture-driven checkout example
│   │   │   └── e2e-checkout-env.spec.ts    # Checkout flow driven entirely by .env
│   │   └── APItests/             # Restful Booker API specs (numbered learning levels)
│   │       ├── 01_restfulbooker_raw/             # Raw `request` fixture specs (no helper abstraction)
│   │       │   ├── 01_Basic_Ping.spec.ts           # Ping request (GET /ping)
│   │       │   ├── 02_Post_Operation.spec.ts       # Create booking (POST /booking)
│   │       │   ├── 03_newContext_API.spec.ts       # Isolated headers via request.newContext
│   │       │   ├── 04_put_operation.spec.ts        # Update booking (auth + create + PUT)
│   │       │   └── 05_curd.spec.ts                 # Serial CRUD flow (token → create → update)
│   │       ├── 02_restfulbooker_apiHelper/       # ApiHelper class-based specs
│   │       │   ├── create-booking.spec.ts          # POST /booking via ApiHelper
│   │       │   └── update-booking.spec.ts          # PUT /booking/{id} with Cookie token
│   │       ├── 03_restfulbooker_fixture_e2e_api/ # BookingApi + fixture-driven E2E
│   │       │   ├── booking-crud.e2e.spec.ts        # Full lifecycle: create → update → delete
│   │       │   ├── booking-crud-end-to-end.ponytail.spec.ts # Managed-token (auto re-auth) variant
│   │       │   └── booking-negative.spec.ts        # 404/500/403 negative paths
│   │       ├── 04_jsonpath_plus/                 # JSONPath query examples
│   │       │   ├── jsonpath-queries.e2e.spec.ts    # Live JSONPath assertions
│   │       │   ├── jsonpath-cheatsheet.md          # JSONPath reference
│   │       │   └── store.json                      # Sample document for JSONPath
│   │       └── 05_ajv_json_schema/               # ajv + ajv-formats schema validation
│   │
│   ├── api/                      # API service layer
│   │   └── BookingAPI.ts         # BookingApi — typed Restful Booker client (auth + CRUD)
│   │
│   ├── utils/                    # Shared utilities
│   │   ├── logger.ts             # Winston logger — console + file, scoped child loggers
│   │   ├── UtilElementLocator.ts # Playwright action wrapper — click, fill, getText with logging
│   │   ├── DataGenerator.ts      # Faker.js data — credentials, checkout customers, profiles
│   │   ├── visualStep.ts         # Screenshot-capturing step wrapper (opt-in via env)
│   │   ├── APIHelper.ts          # Generic HTTP client — GET/POST/PUT/PATCH/DELETE + retry + JSON parsing
│   │   └── CustomReporter.ts     # TTA custom HTML reporter — live refresh, tabs, filters, history
│   │
│   ├── ai/                       # AI agent stubs used by the custom reporter
│   │   ├── agents/
│   │   │   ├── rcaAgent.ts       # Root-cause analysis stub (LLM not wired)
│   │   │   └── flakyAnalyzer.ts  # Deterministic flaky-test diff
│   │   └── config/
│   │       └── providers.ts      # LLM provider stub (hasApiKey)
│   ├── config/                   # Environment-driven config
│   │   ├── env.ts                # dotenv loader + requireEnv / envOr / assertEnv
│   │   └── credentials.ts        # Login credentials resolved from env vars (with defaults)
│   ├── fixtures/                 # Playwright test fixtures
│   │   ├── test-base.ts          # Custom `test` pre-wired with all Page Objects
│   │   └── booker.fixture.ts     # API fixtures — `bookingApi` + `bookerToken`
│   └── testdata/                 # Static + generated test data
│       ├── logintestdata.json    # Standard + edge-case users for the TTACart demo
│       └── booking.data.ts       # Faker booking builders + pinned dates for JSONPath
│
├── .claude/                      # Claude Code skills + ship command (adapted to this repo)
├── .commandcode/                 # Command Code project config + slash commands
│   └── commands/
│       └── gogo.md               # /gogo — update README, commit, and push to master
├── .github/
│   ├── workflows/playwright.yml  # CI: seed .env, run headed via xvfb, upload report
│   └── copilot-instructions.md   # Copilot skill/rules reference
├── docs/                         # Supporting docs + collection files
│   └── postman-api-collection/
│       └── restful-booker-API.postman_collection.json
├── learnings/                    # Feature + wiring writeups
├── CLAUDE.md                     # Claude Code project guidance
├── .env.example                  # Documented env vars (copy to .env for env-driven spec)
├── tta-report/                   # Generated TTA custom reports (auto-created)
├── logs/                         # Winston log output — combined.log
└── reports/                      # Build snapshots for flaky analysis
```

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Run all tests
npx playwright test

# Run a specific test in headed mode
npx playwright test src/tests/Login/login.spec.ts --headed

# Run with a different environment
TTA_ENV=stg npx playwright test
```

### Command Code slash commands

| Command | What it does |
|---|---|
| `/gogo` | Update the parent `README.md`, commit the latest source/docs changes, and push to `master` |

A Postman collection for the Restful Booker API lives at `docs/postman-api-collection/restful-booker-API.postman_collection.json`.

---

## ⚙️ Configuration

### Environments

Set `TTA_ENV` to switch target URL:

| `TTA_ENV` | Default URL |
|---|---|
| `qa` (default) | `https://app.thetestingacademy.com` |
| `stg` / `staging` | `https://stage.thetestingacademy.com` |
| `prod` | `https://app.thetestingacademy.com` |
| `dev` / `local` | `http://localhost:3000` |
| `api` | `https://restful-booker.herokuapp.com` |

Override any URL with `BASE_URL`, `QA_BASE_URL`, `STG_BASE_URL`, etc.

### Credentials

Login credentials come from environment variables, falling back to the TTACart demo defaults:

| Env var | Default |
|---|---|
| `STANDARD_USER` | `standard_user` |
| `TTA_SECRET` | `tta_secret` |

```bash
# Run against custom credentials
STANDARD_USER=my_user TTA_SECRET=my_secret npx playwright test
```

The resolved values live in `src/config/credentials.ts`; the full user set (including `locked_out_user`, `problem_user`, `performance_glitch_user`, `error_user`, and `visual_user`) is defined in `src/testdata/logintestdata.json`.

### Environment-driven spec

The spec `src/tests/End2End/e2e-checkout-env.spec.ts` reads its entire flow from `.env` via `src/config/env.ts` (`requireEnv` / `envOr` / `assertEnv`). Required and optional keys:

| Env var | Required | Purpose |
|---|---|---|
| `STANDARD_USER` | yes | login username |
| `TTA_SECRET` | yes | login password |
| `CHECKOUT_ITEM_ID` | yes | product to add to cart |
| `CHECKOUT_FIRST_NAME` | no (falls back to Faker) | guest first name |
| `CHECKOUT_LAST_NAME` | no (falls back to Faker) | guest last name |
| `CHECKOUT_POSTAL_CODE` | no (falls back to Faker) | guest postal code |

Copy `.env.example` to `.env` to run it:

```bash
cp .env.example .env
npx playwright test src/tests/End2End/e2e-checkout-env.spec.ts
```

The other specs do **not** read `.env`; this env setup is scoped to the env-driven spec only.

### Logging

Controlled by `LOG_LEVEL` (default `info`). Set to `debug` for verbose element-level logs:

```bash
LOG_LEVEL=debug npx playwright test
```

Logs write to **console** (colorized) and **`logs/combined.log`** (plain text).

See [KBlogger.md](./KBlogger.md) for the full list of supported log levels, examples, and output destinations.

---

## 🧱 Architecture

The framework follows a **3-tier Page Object Model**:

```
Test (login.spec.ts)
  │
  ├── LoginPage (page object)
  │     └── BasePage (abstract)
  │           ├── UtilElementLocator  ← wraps every Playwright action with logging + 15s timeout
  │           └── Logger              ← scoped Winston child logger
  │
  └── Logger (direct)                ← scoped to 'login.spec'
```

### BasePage

Every page object extends `BasePage`, which provides three built-in capabilities:
- **`this.page`** — raw Playwright `Page` handle
- **`this.el`** — `UtilElementLocator`, a thin wrapper around `click`, `fill`, `getText`, etc. that logs every action and uses a 15s default timeout
- **`this.log`** — a Winston child logger tagged with the page class name

### Test fixtures

Instead of constructing page objects by hand in each spec, import the pre-wired `test` from `@fixtures/test-base` and request the page you need:

```typescript
import { test, expect } from '@fixtures/test-base';

test('add to cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.open();
    await inventoryPage.addToCart('tta-bike-light');
    await cartPage.open();
    expect(await cartPage.rowCount()).toBe(1);
});
```

Available fixtures include all seven Page Objects plus reusable application states:

| Fixture | Description |
|---|---|
| `loginPage` … `checkoutCompletePage` | Constructed Page Objects, handed over without navigating |
| `invalidLogin` | Logs in as the locked-out user and asserts the error is shown |
| `validLogin` | Logs in as the standard user and waits for the login form to hide |
| `loginWithInventory` | Depends on `validLogin` and asserts the inventory page is loaded |
| `loginWithSelectedItem` | Depends on `loginWithInventory` and adds one item to the cart |

The standard and locked-out credentials used by these state fixtures are pulled from `src/testdata/logintestdata.json`.

### Visual steps

`visualStep(page, title, body)` behaves like `test.step`, but when `ATTACH_SCREENSHOTS=true` it also captures a screenshot at the end of the step and attaches it to the TTA report:

```typescript
import { visualStep } from '@utils/visualStep';

await visualStep(page, 'Add one item to the cart', async () => {
    await inventoryPage.addToCart('tta-bike-light');
});
```

### API layer

The API side mirrors the UI's three-tier layering. `@utils/APIHelper` is a generic HTTP client (`get` / `post` / `put` / `patch` / `delete`, plus `callApiWithRetry`, `parseJsonResponse`, and `isSuccess` / `isFailureClient`). On top of it sits `@api/BookingAPI` (`BookingApi`), a typed Restful Booker client that:

- Wraps `/auth`, `/booking`, and `/booking/{id}` with typed interfaces (`Booking`, `CreateBookingResponse`, `BookingFilters`).
- Manages the auth token — the first authenticated call mints one, and a mutating call auto re-auths and retries once on `403` (restful-booker answers a bad/expired token with `403`, never `401`).
- Exposes raw `*Response()` methods (`getBookingResponse`, `createBookingResponse`, `updateBookingResponse`) so negative tests assert exact statuses (`404` / `500` / `403`) instead of catching a thrown error.

`@fixtures/booker.fixture` provides `bookingApi` (a ready-made `BookingApi` built on Playwright's `request`) and `bookerToken` (a token minted via `POST /auth`). Test payloads are built by `@testdata/booking.data` (`buildBooking` / `buildBookingFromGenerator`), which centralize Faker-generated fields and a pinned check-in date used by the JSONPath specs.

### Logging preserves context

Every log line carries a `[scope]` tag so you know exactly where it came from:

```
2026-08-12 16:34:13 [info] [login.spec] Opening the login page
2026-08-12 16:34:13 [info] [LoginPage] Open Login Page
2026-08-12 16:34:14 [info] [login.spec] Loggin in as standard user
2026-08-12 16:34:14 [info] [LoginPage] loginAs standard_user
```

### Path Aliases

`tsconfig.json` maps clean imports — no `../../` paths:

```typescript
import { LoginPage } from '@pages/LoginPage';
import { createLogger } from '@utils/logger';
import { test } from '@fixtures/test-base';
import { credentials } from '@config/credentials';
import loginTestData from '@testdata/logintestdata.json';
import { BookingApi } from '@api/BookingAPI';
```

---

## 📊 Custom TTA Reporter

The framework includes a custom HTML reporter (`CustomReporter.ts`) that:

- **Updates live** during test execution (5-second auto-refresh)
- **Console output** shows every step with ✅/❌ status and duration
- **Tabbed reports**: Test Results | AI Data | AI Verdict | Flaky
- **Filters** by status (passed/failed/skipped) and priority (P0, P1, smoke)
- **Expandable test details** with steps, console logs, screenshots, video, and trace links
- **History page** cataloging all past runs
- **Screenshot modal** viewer
- **AI analysis tabs** (RCA verdicts & flaky detection — scaffolded, requires LLM API key)

Reports are generated in `tta-report/`:
- `report_{runId}.html` — full report per run
- `index.html` — redirects to the latest
- `history.html` — all historical reports

The reporter runs alongside Playwright's built-in HTML and list reporters.

---

## 🧪 Running Tests

```bash
# All tests
npx playwright test

# Single file, headed
npx playwright test src/tests/Login/login.spec.ts --headed

# Full end-to-end checkout flow, headed
npx playwright test src/tests/End2End/e2e_checkout.spec.ts --headed

# Env-driven checkout flow (reads .env)
npx playwright test src/tests/End2End/e2e-checkout-env.spec.ts

# Debug mode (step through)
npx playwright test --debug

# With verbose log output
LOG_LEVEL=debug npx playwright test

# CI mode
CI=true npx playwright test

# API specs (level-by-level under src/tests/APItests/, baseURL resolves to restful-booker)
npx playwright test src/tests/APItests/
```

---

## 🚦 Continuous Integration

GitHub Actions runs the suite on push and pull request to `main`/`master` via `.github/workflows/playwright.yml`.

The workflow installs dependencies and browsers, seeds `.env` from `.env.example`, then runs the suite headed under `xvfb-run` (since `headless: false`). It uploads `playwright-report/` as an artifact (30-day retention).

The seed step is load-bearing: `.env` is gitignored, so the runner has none. Without it, the env-driven spec throws at collection because its required keys (`STANDARD_USER`, `TTA_SECRET`, `CHECKOUT_ITEM_ID`) are missing.

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `@playwright/test` | Test runner + assertions |
| `winston` | Structured logging |
| `@faker-js/faker` | Test data generation |
| `dotenv` | Environment variable loading |
| `ajv` + `ajv-formats` | JSON schema validation |
| `xlsx` | Excel file parsing |
| `csv-parse` | CSV file parsing |
| `jsonpath-plus` | JSONPath queries |
| `allure-playwright` | Allure reporting integration |

---

## 📄 License

ISC
