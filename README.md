# Playwright Demo

A self-contained demo project for learning end-to-end testing with [Playwright](https://playwright.dev/).

The repository contains two things:

1. **A local Swag Labs store clone** — an [Astro](https://astro.build/) site that recreates the Sauce Labs demo store (login, inventory, cart, and a three-step checkout). All state lives in the browser's `localStorage`/`sessionStorage`, so there is no backend or account to set up.
2. **A Playwright test suite** — page objects, data-driven scenarios, and specs that exercise the store in Chromium, Firefox, and WebKit.

Because the site is built into this repo, the tests run against a known, versioned target instead of the public saucedemo.com. Playwright builds the site and serves it automatically before running tests.

## Requirements

- [Node.js](https://nodejs.org/) 24.24.0 or newer
- [pnpm](https://pnpm.io/) 12 or newer

## Getting started

```bash
git clone https://github.com/maxandrezils/playwright-demo.git
cd playwright-demo
pnpm install
pnpm exec playwright install --with-deps
```

`pnpm exec playwright install` downloads the browser binaries Playwright drives. You only need to run it again after upgrading Playwright.

## Running the demo site

```bash
pnpm dev        # Astro dev server at http://127.0.0.1:4322
pnpm build      # build static HTML/JS/CSS into dist/
pnpm preview    # preview the production build
```

To run the built site the same way the tests do (without Astro):

```bash
pnpm build && node scripts/serve.mjs 4322
```

Log in at `http://127.0.0.1:4322/` with any accepted username and the password `secret_sauce`. The accepted usernames are listed on the login page; `standard_user` is the one the test suite uses. `locked_out_user` always shows a "locked out" error.

## Running the tests

Playwright starts its own server (`pnpm build && node scripts/serve.mjs 4322`) before running tests, so you do not need to start the dev server yourself.

```bash
pnpm test:all      # run every test
pnpm test:smoke    # run tests tagged @smoke
pnpm test:visual   # run tests tagged @visual
```

Other useful invocations:

```bash
pnpm exec playwright test tests/spec/login.spec.ts   # a single spec
pnpm exec playwright test --project=chromium         # one browser only
pnpm exec playwright test --ui                       # interactive UI mode
pnpm exec playwright show-report                     # open the last HTML report
```

Notes:

- `test:smoke` and `test:visual` filter tests by tags in their titles. `@smoke` marks critical-path scenarios (login, add/remove items, cart, checkout), and `@visual` marks UI rendering/state checks (sort order, validation errors, confirmation screen). Tag new tests the same way, for example `test("... @smoke", ...)`.
- Playwright runs Chromium, Firefox, and WebKit by default. Browser binaries must be installed first. The suite currently has 44 tests per browser (132 total).
- On CI, tests retry twice and run with a single worker. Locally they run fully parallel with no retries.
- Traces are captured on the first retry, and the HTML report is written to `playwright-report/`.

## Project layout

```
src/
  pages/          Astro pages (one per store screen)
  layouts/        Shared page chrome, header, cart badge, side menu
  scripts/        Client-side store: session, cart, checkout info
  data/           Product catalogue
  styles/         Global CSS
public/img/       Product SVGs
scripts/serve.mjs Minimal static file server for dist/ (used by Playwright)
tests/
  spec/           Playwright spec files (*.spec.ts)
  pom/
    pages/        Page objects, one per screen
    components/   Shared components (e.g. header with cart badge assertions)
  scenarios/      Data tables consumed by specs
docs/             Project documentation (see below)
```

## Documentation

- [docs/architecture.md](docs/architecture.md) — how the demo store works: pages, auth, cart and checkout state, and the static server.
- [docs/testing.md](docs/testing.md) — testing conventions: page objects, scenario data, adding specs, configuration, and known gaps.
- [docs/routes-and-testids.md](docs/routes-and-testids.md) — route reference with the `data-test` selectors and storage keys each screen uses.

## Linting and formatting

```bash
pnpm lint       # format tests/ with Biome (writes changes)
pnpm lint:fix   # same as pnpm lint
```

Biome is configured in `biome.json` with 4-space indentation, double quotes, and no semicolons. The current `lint` script only formats the `tests/` directory; it does not check `src/`. VS Code users with the recommended Biome extension get format-on-save through `.vscode/settings.json`. A Husky `pre-commit` hook is installed by `pnpm install`.

## CI

Two GitHub Actions workflows run on pushes and pull requests to `main`:

- `Playwright Tests` installs dependencies and browsers with pnpm and runs the full suite, uploading `playwright-report/` as an artifact.
- `Lint TypeScript` runs the `lint` script.

## Contributing

Contributions are welcome. Open an issue or pull request, keep new specs and page objects consistent with the conventions in [docs/testing.md](docs/testing.md), tag critical tests with `@smoke` and UI checks with `@visual`, and run `pnpm lint` and `pnpm test:all` before pushing.

## Acknowledgments

- [Playwright](https://playwright.dev/) — browser automation library by Microsoft
- [Astro](https://astro.build/) — static site framework
- [Biome](https://biomejs.dev/) — formatter and linter
- [Sauce Labs](https://saucelabs.com/) — the demo store this site recreates
