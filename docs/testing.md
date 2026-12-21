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
- `inventoryItemScenarios.ts` — all six products, with optional `@smoke` tag.
- `addFromInventory.ts` — all six products for adding/removing directly from the inventory grid.
- `yourCart.ts` — cart items used by the remove-item tests.
- `checkoutStepOne.ts` — missing-field combinations and the expected validation error for each.
- `checkoutStepTwo.ts` — cart contents with expected subtotal, tax, and total.
- `checkoutComplete.ts` — full checkout journey items, customer info, expected total, and optional tags.

Scenario entries may include a `tag` string (for example `"@smoke"`, `"@visual"`, or `"@smoke @visual"`). Specs append it to the generated test title when present; use `""` when untagged.

### Current specs

There are 44 tests per browser project (132 total). Every spec asserts real behaviour.

| Spec | Covers |
| --- | --- |
| `login.spec.ts` | Valid login (`@smoke`), logout (`@smoke`), and every invalid-login error message |
| `inventory.spec.ts` | Sorting the inventory by name and price (`@visual`) |
| `inventoryItem.spec.ts` | All six products: product name on the detail page, add/remove, button state, and cart badge count/visibility |
| `addFromInventory.spec.ts` | All six products added and removed from the inventory grid, plus a multi-item badge and cart contents test |
| `yourCart.spec.ts` | Empty-cart state and blocked checkout, Continue Shopping, removing items, and checkout navigation |
| `checkoutStepOne.spec.ts` | Validation errors for missing fields (`@visual`), plus valid info advancing to the overview with correct totals |
| `checkoutStepTwo.spec.ts` | Overview item names and subtotal/tax/total for single and multiple items, and Cancel returning to the cart |
| `checkoutComplete.spec.ts` | Full journey from inventory through cart and checkout to confirmation, badge cleared, and Back to inventory |

### Tags

- `@smoke` — critical-path tests: login/logout, add/remove item, cart remove/empty-checkout, overview totals/cancel, full checkout journey. 14 per browser.
- `@visual` — rendered UI state/order checks: inventory sort order, checkout validation error display, confirmation screen. These are DOM/text assertions, not pixel diffs. 8 per browser.

Run either suite with `pnpm test:smoke` or `pnpm test:visual`.

## Adding a test

1. Add or extend a page object under `tests/pom/` with locators and actions/assertions.
2. If the test is data-driven, add entries to an array in `tests/scenarios/`.
3. Add a spec in `tests/spec/` that logs in via `LoginPage` in `beforeEach` when testing protected pages.
4. Run it against one browser first (`--project=chromium`), then all projects.
5. Format with `pnpm lint` (Biome, 4 spaces, double quotes, no semicolons).

Tag new tests when they fit a suite: `@smoke` for critical-path checks and `@visual` for visual checks, so `pnpm test:smoke` and `pnpm test:visual` pick them up.

## Known gaps and caveats

- **No pixel visual snapshots.** `@visual` marks DOM/text/order checks; there are no screenshot baselines to maintain across operating systems.
- **Untested menu actions.** Reset App State, All Items, About, and direct navigation to protected pages without a session are not covered yet; see `TODO`.
- **No `test` script.** `package.json` defines `test:all`, `test:smoke`, and `test:visual`; use `pnpm test:all` (or `pnpm exec playwright test`).
- **Lint is format-only.** `pnpm lint` runs `biome format --write ./tests`, which rewrites files and ignores `src/`.
- **CI lint is format-only.** Both workflows use pnpm 12, Node 24.24.0, current action versions (`checkout@v7`, `setup-node@v7`, `pnpm/action-setup@v6`, `upload-artifact@v7`), all running on the Node 24 action runtime, and `pnpm install --frozen-lockfile`. The lint job runs `pnpm lint`, which rewrites `tests/` with Biome but does not fail on unformatted code or check `src/`.
- **WebKit and Firefox** require their Playwright browser binaries to be installed (`pnpm exec playwright install --with-deps`).
