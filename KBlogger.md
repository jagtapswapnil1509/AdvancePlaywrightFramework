# KBlogger — Logging Levels

This document covers the logging levels supported by the framework's Winston-backed logger (`src/utils/logger.ts`).

## How levels work

The logger does **not** define custom levels — it inherits Winston's standard **npm** log levels. The active threshold is driven by the `LOG_LEVEL` environment variable and defaults to `info`.

```typescript
const LOG_LEVEL = process.env.LOG_LEVEL ?? 'info';
```

Winston only emits messages whose severity is **equal to or more important than** the configured level. With the default `info`, anything below `info` (`http`, `verbose`, `debug`, `silly`) is silently dropped.

## Supported levels

| Level    | Severity | Default visible | Typical use                                              |
|----------|----------|-----------------|----------------------------------------------------------|
| `error`  | 0        | Yes             | Failures that need attention (exceptions, broken flows)  |
| `warn`   | 1        | Yes             | Recoverable problems, deprecations, unexpected state     |
| `info`   | 2        | Yes             | Normal, high-level flow milestones (default threshold)   |
| `http`   | 3        | No              | HTTP request/response logging                            |
| `verbose`| 4        | No              | Detailed step-by-step tracing                            |
| `debug`  | 5        | No              | Diagnostic / developer-only detail                       |
| `silly`  | 6        | No              | Extreme, low-level noise (rarely used)                   |

> Severity `0` is the most important; higher numbers are less important. A message is logged when its severity `<=` the configured level's severity.

## Enabling the lower levels

```bash
# Show verbose and debug (but not silly)
LOG_LEVEL=debug npx playwright test

# Show everything including silly
LOG_LEVEL=silly npx playwright test

# Only errors and warnings
LOG_LEVEL=warn npx playwright test
```

On Windows (PowerShell):

```powershell
$env:LOG_LEVEL="debug"; npx playwright test
```

## Usage examples

The logger exposes two entry points:

- `logger` — the shared root logger.
- `createLogger(scope)` — a child logger tagged with a scope label (use the class name).

```typescript
import logger, { createLogger } from '@utils/logger';

// Root logger
logger.error('Failed to place order', { orderId: 123 });
logger.warn('Stock is low for item #abc-123');
logger.info('Checkout flow started');
logger.http('GET /api/products -> 200');
logger.verbose('Filled #first-name with John');
logger.debug('Selector resolved to #login-button');
logger.silly('Raw element bounding box: { x: 10, y: 20 }');

// Scoped child logger (recommended in Page Objects)
const log = createLogger('CheckoutStepOnePage');
log.error('Could not click continue button');
log.debug('Resolved #continue to visible state');
```

### Expected output

At the default `info` level, only `error`, `warn`, and `info` lines appear:

```
2026-06-02 07:40:01 [error] [CheckoutStepOnePage] Could not click continue button
2026-06-02 07:40:01 [warn] Stock is low for item #abc-123
2026-06-02 07:40:01 [info] [CheckoutStepOnePage] Checkout flow started
```

The `[CheckoutStepOnePage]` tag is the `scope` passed to `createLogger`, so each line shows exactly where it originated.

## Output destinations

| Transport | Format                              | Purpose                          |
|-----------|-------------------------------------|----------------------------------|
| Console   | Colourised, timestamped             | Immediate feedback during runs   |
| File      | Plain text → `logs/combined.log`    | Persistent artifact for CI       |
