# Testing guide

The suite uses Playwright Test with TypeScript. Tests live under `tests/` and are organised into three layers: **specs** (Playwright tests), **page objects** (screen interactions and locators), and **scenario data** (arrays of inputs/expectations iterated by specs).

## Running tests

```bash
pnpm test:all                                       # all projects and specs
pnpm exec playwright test tests/spec/login.spec.ts  # one spec
pnpm exec playwright test --project=chromium
pnpm exec playwright test --headed                  # watch the browser
pnpm exec playwright test --ui                      # interactive UI mode
pnpm exec playwright show-report
```

The Playwright config starts the site for you via `webServer`:

```ts
command: 'pnpm build && node scripts/serve.mjs 4322'
url: 'http://127.0.0.1:4322/'
```

Locally an already-running server on that URL is reused (`reuseExistingServer: !process.env.CI`). On CI every run rebuilds and starts fresh, with 2 retries and 1 worker. Locally tests run fully parallel with no retries. The base URL defaults to `http://127.0.0.1:4322/` and can be overridden with the `BASE_URL` environment variable. Traces are recorded on the first retry, and the HTML report goes to `playwright-report/`.

## Directory structure

```
tests/
  spec/                    *.spec.ts — test files
  pom/
    pages/                 Page objects, one per screen
    components/            Shared components (header)
  scenarios/               Data tables used by specs
```

### Page objects

Each screen has a class in `tests/pom/pages/` that takes the Playwright `Page` in its constructor and exposes locators plus action/assertion methods. Examples:

- `LoginPage` — `login()`, `expectErrorMessage()`
- `InventoryPage` — sorting, add/remove, navigating to item details, inventory count/heading assertions
- `CheckoutStepOnePage`, `CheckoutStepTwoPage`, `CheckoutCompletePage`, `YourCartPage`, `InventoryItemPage`

`tests/pom/components/header.page.ts` covers the shared header and side menu (open/close menu, all items, cart count visibility, logout).

Conventions:

- Locators prefer stable `data-test` attributes or ids over text or CSS structure.
- Assertions live in page-object methods where practical, using `expect` from `@playwright/test`.
- Navigation is by explicit `.html` paths (for example `/checkout-step-one.html`) because the site is built with `build.format: "file"`.

### Scenario data

Specs that iterate over cases import an array from `tests/scenarios/`. Each entry describes one case and is turned into its own test via a `for` loop inside `test.describe`.

Examples:

- `loginScenarios.ts` — locked user, unknown user, wrong password, missing username/password, each with the expected error message.
- `inventoryScenarios.ts` — each sort option and the product expected first.
- `checkoutStepOne.ts` — missing-field combinations for the checkout form.
- `inventoryItemScenarios.ts` — products used by the add/remove from item detail tests.

### Current specs

| Spec | Covers |
| --- | --- |
| `login.spec.ts` | Valid login, logout, and every invalid-login scenario |
| `inventory.spec.ts` | Sorting the inventory by name and price |
| `inventoryItem.spec.ts` | Adding/removing products from the individual item page and cart badge state |
| `checkoutStepOne.spec.ts` | Submitting the checkout information form with missing fields |
| `yourCart.spec.ts`, `checkoutStepTwo.spec.ts` | Placeholders (empty) |
| `checkoutComplete.spec.ts` | Placeholder test body (no assertions yet) |

## Adding a test

1. Add or extend a page object under `tests/pom/` with locators and actions/assertions.
2. If the test is data-driven, add entries to an array in `tests/scenarios/`.
3. Add a spec in `tests/spec/` that logs in via `LoginPage` in `beforeEach` when testing protected pages.
4. Run it against one browser first (`--project=chromium`), then all projects.
5. Format with `pnpm lint` (Biome, 4 spaces, double quotes, no semicolons).

Tag new tests when they fit a suite: `@smoke` for critical-path checks and `@visual` for visual checks, so `pnpm test:smoke` and `pnpm test:visual` pick them up.

## Known gaps and caveats

- **No tags yet.** No spec currently contains `@smoke` or `@visual`, so `test:smoke` and `test:visual` match zero tests.
- **No `test` script.** `package.json` defines `test:all`, `test:smoke`, and `test:visual`; use `pnpm test:all` (or `pnpm exec playwright test`).
- **Lint is format-only.** `pnpm lint` runs `biome format --write ./tests`, which rewrites files and ignores `src/`.
- **CI lint workflow is stale.** `.github/workflows/lint.yml` uses Node 16 and npm, while the project requires Node 18+ and pnpm; `playwright.yml` pins pnpm 8 and Node 18, and both workflows use older action versions (`actions/*@v3`).
- **WebKit and Firefox** require their Playwright browser binaries to be installed (`pnpm exec playwright install --with-deps`).
- Checkout step two and complete have no real test coverage yet; see `TODO` for planned scenarios.
