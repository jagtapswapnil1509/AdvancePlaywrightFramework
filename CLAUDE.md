# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies and browsers
npm install
npx playwright install

# Run all tests
npx playwright test

# Run a single test file
npx playwright test src/tests/Login/login.spec.ts

# Headed mode
npx playwright test --headed

# Target a specific environment
TTA_ENV=stage npx playwright test

# View HTML report
npx playwright show-report
```

No build step. `tsconfig.json` uses `commonjs` modules; `playwright.config.ts` is TypeScript and Playwright handles `ts` files natively.

## Architecture

**Layers:**

| Directory | Purpose |
|-----------|---------|
| `src/pages/` | Page Object Model classes. One class per page/section. |
| `src/api/` | API request helpers (REST/GraphQL) using Playwright's `APIRequestContext`. |
| `src/fixtures/` | Custom Playwright fixtures extending `test.extend()`. Combine page objects + API clients. |
| `src/testdata/` | Static JSON/CSV/Excel data and Faker.js data generators. |
| `src/tests/` | Test specs. Import from fixtures, not directly from pages/api. |
| `src/config/` | Environment config, credentials, and the `.env` loader. |
| `src/utils/` | Shared utilities (schema validators via Ajv, JSON path queries via jsonpath-plus, file readers for CSV/Excel). |
| `src/ai/` | AI agent stubs used by the custom reporter (RCA, flaky detection, providers). |

Test specs live under `src/tests/Login/` and `src/tests/End2End/`.

**Pattern to follow for new tests:**
1. Create page object in `src/pages/` with locators and actions.
2. Create a custom fixture in `src/fixtures/` that injects page objects.
3. Write the test in `src/tests/` using only the fixture.

## Path Aliases

Configured in `tsconfig.json` (no runtime resolution needed since Playwright compiles natively):

```
@api/*       → src/api/*
@config/*    → src/config/*
@fixtures/*  → src/fixtures/*
@pages/*     → src/pages/*
@testdata/*  → src/testdata/*
@utils/*     → src/utils/*
```

## Environment Switching

Set `TTA_ENV` to `qa` | `dev` | `local` | `stg` | `stage` | `staging` | `prod` | `production` | `api`. Falls back to `qa`. A `BASE_URL` env var bypasses all resolution. See `playwright.config.ts:resolveBaseURL()`.

`.env` is loaded by importing `src/config/env.ts`, which exports `requireEnv`, `envOr`, and `assertEnv`. It is used by the env-driven spec `src/tests/End2End/e2e-checkout-env.spec.ts`. The existing specs do not depend on `.env`; they read credentials through `@config/credentials`.

Other env vars: `LOG_LEVEL`, `TEST_ENV`, `TEST_AUTHOR`, `ATTACH_SCREENSHOTS`, `STANDARD_USER`, `TTA_SECRET`.

## Key Dependencies

- **`@playwright/test`** — test runner + assertions + browser automation.
- **`@faker-js/faker`** — generate random test data (names, emails, addresses).
- **`ajv` + `ajv-formats`** — JSON schema validation for API response contracts.
- **`jsonpath-plus`** — query JSON responses with JSONPath expressions.
- **`csv-parse` / `xlsx`** — read CSV/Excel files for data-driven tests.
- **`winston`** — structured logging.
- **`allure-playwright`** — Allure report integration (not yet wired in `playwright.config.ts` reporters).
- **`dotenv`** — load `.env` into `process.env`.

## CI

GitHub Actions on `.github/workflows/playwright.yml`. Triggers on push/PR to `main`/`master`. Runs on ubuntu-latest, installs deps + browsers, seeds `.env` from `.env.example`, runs `npx playwright test` under `xvfb-run` (because tests are headed), and uploads `playwright-report/` (30-day retention).

## Configuration Defaults

- Test timeout: 60s, expect timeout: 10s.
- `fullyParallel: true`.
- Retries: 2 on CI (`process.env.CI`), 0 locally.
- Screenshots: `only-on-failure` when `ATTACH_SCREENSHOTS=true`, otherwise `off`.
- Video: `on`. Trace: `on` for every test.
- Single browser project: `chromium` (Desktop Chrome) at 1920x1080, headed.
