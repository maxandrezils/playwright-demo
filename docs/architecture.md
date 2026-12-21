# Architecture

The project is a static Astro site that clones the Swag Labs / Sauce Labs demo store, plus a Playwright suite that tests it. There is no backend, database, or external API: every page is pre-rendered HTML, and all state lives in browser storage.

## Site

### Build and routing

`astro.config.mjs` sets `build.format: "file"`, so each page in `src/pages/` builds to `<name>.html` in `dist/`. Navigation between pages therefore uses explicit `.html` URLs (for example `/inventory.html`), not directory-style paths. The dev server runs on `127.0.0.1:4322`.

### Layout and shell

`src/layouts/Layout.astro` wraps every page and provides:

- The header with the logo, burger-menu button, and cart link/badge (hidden on the login page via `showChrome={false}`).
- The side menu with **All Items**, **About**, **Reset App State**, and **Logout**.
- An inline auth guard for protected pages: when `protectedPage` is true (the default whenever the chrome is shown), a small inline script checks for the session key and redirects to `/` if it is missing. Individual page scripts also call `requireAuth()`.

**Reset App State** clears the cart and returns to the inventory page. **Logout** clears both session and cart, then returns to `/`.

### State and storage

All persistence lives in `src/scripts/store.ts` and wraps browser storage:

| Key | Storage | Contents |
| --- | --- | --- |
| `saucedemo.session` | `localStorage` | Logged-in username |
| `saucedemo.cart` | `localStorage` | JSON array of product slugs |
| `saucedemo.checkout` | `sessionStorage` | JSON `{ firstName, lastName, postalCode }` |

Cart operations (`addToCart`, `removeFromCart`, `clearCart`, `isInCart`, `cartCount`) work with product slugs and ignore duplicates. Totals are computed from the catalogue: subtotal is the sum of prices, tax is 8% rounded to cents, and total is subtotal plus tax. `updateCartBadge()` keeps the header badge in sync with the cart count.

The checkout form values saved on step one are read only by step two; **Finish** on the overview page clears the cart and navigates to the confirmation page.

### Products

`src/data/products.ts` is the single source of truth for the six products (id, slug, name, price, description, image). `formatPrice`, `findProductBySlug`, and `findProductById` are shared helpers. Product images are SVGs in `public/img/`.

Individual product pages are reached with `/inventory-item.html?id=<product id>`; an unknown or missing id falls back to the first product.

### Login behaviour

`src/pages/index.astro` validates credentials client-side. Accepted usernames are shown on the page and all use the password `secret_sauce`.

Error messages (all prefixed with `Epic sadface:`):

- Missing username: `Username is required`
- Missing password: `Password is required`
- `locked_out_user` with the correct password: `Sorry, this user has been locked out.`
- Unknown user or wrong password: `Username and password do not match any user in this service`

A successful login stores the username in `localStorage` and navigates to `/inventory.html`.

### Inventory and sorting

The inventory page reads the catalogue, renders every product, and supports sorting via the `[data-test="product_sort_container"]` select:

- `az` — name A to Z
- `za` — name Z to A
- `lohi` — price low to high
- `hilo` — price high to low

Each product card has an add/remove button whose `data-test` is `add-to-cart-<slug>` or `remove-<slug>`, and the product title links to the detail page by numeric id.

### Checkout flow

1. **Cart** (`/cart.html`) — lists items in the cart, allows removing items, links back to inventory, and goes to checkout. An empty cart shows "Your cart is empty. Add some products first." and clicking Checkout stays on the page.
2. **Step one** (`/checkout-step-one.html`) — validates that first name, last name, and postal code are each present, showing `Error: First Name is required`, `Error: Last Name is required`, or `Error: Postal Code is required` as appropriate. Valid input is saved to `sessionStorage` and moves to step two.
3. **Step two** (`/checkout-step-two.html`) — shows items and subtotal/tax/total. **Finish** clears the cart and navigates to the confirmation page; **Cancel** returns to the cart.
4. **Complete** (`/checkout-complete.html`) — confirmation screen with a **Back to products** link.

All pages from the cart onwards require a session.

## Static server

`scripts/serve.mjs` is a small Node HTTP server used by Playwright's `webServer`. It serves files from `dist/`, maps `/` to `/index.html`, resolves directories to `index.html`, sets basic MIME types, rejects paths that escape `dist/`, returns 404 for missing files, and listens on port `4322` (or the port passed as the first argument / `PORT`).

## Scripts in `package.json`

| Script | What it does |
| --- | --- |
| `dev` | Astro dev server on port 4322 |
| `build` | Static production build into `dist/` |
| `preview` | Astro preview server |
| `lint` | Biome format (with write) on `./tests` |
| `test:smoke` | Playwright tests matching `@smoke` |
| `test:visual` | Playwright tests matching `@visual` |
| `test:all` | All Playwright tests |
| `prepare` | Installs Husky git hooks |
