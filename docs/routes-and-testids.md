# Routes and test selectors

All routes are `.html` files produced by Astro (`build.format: "file"`). Pages other than `/` require a `saucedemo.session` entry in `localStorage`; without it they redirect to `/`.

## Login — `/`

| Element | Selector / attribute |
| --- | --- |
| Form | `#login-form` |
| Username input | `[data-test="username"]`, `#user-name` |
| Password input | `[data-test="password"]`, `#password` |
| Login button | `[data-test="login-button"]`, `#login-button` |
| Error message | `[data-test="error"]`, `#login-error` |

Accepted users (all with password `secret_sauce`): `standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user`.

## Inventory — `/inventory.html`

| Element | Selector / attribute |
| --- | --- |
| Sort select | `[data-test="product_sort_container"]` (`az`, `za`, `lohi`, `hilo`) |
| Product list | `#inventory-list` |
| Product cards | `.inventory_item` |
| Product title link | `#item_<id>_title_link` → `/inventory-item.html?id=<id>` |
| Add / remove button | `[data-test="add-to-cart-<slug>"]`, `[data-test="remove-<slug>"]` |

## Product detail — `/inventory-item.html?id=<id>`

| Element | Selector / attribute |
| --- | --- |
| Product container | `#inventory-item` |
| Back link | `[data-test="back-to-products"]` |
| Add / remove button | `[data-test="add-to-cart-<slug>"]`, `[data-test="remove-<slug>"]` |

An unknown or missing `id` falls back to the first product.

## Cart — `/cart.html`

| Element | Selector / attribute |
| --- | --- |
| Continue shopping | `[data-test="continue-shopping"]` |
| Checkout button | `[data-test="checkout"]` (stays on the cart when empty) |
| Remove item | `#remove-<slug>`, `[data-test="remove-<slug>"]` |
| Empty state | `.empty_state` ("Your cart is empty. Add some products first.") |

## Checkout step one — `/checkout-step-one.html`

| Element | Selector / attribute |
| --- | --- |
| First name | `#first-name`, `[data-test="firstName"]` |
| Last name | `#last-name`, `[data-test="lastName"]` |
| Postal code | `#postal-code`, `[data-test="postalCode"]` |
| Error message | `#checkout-error`, `[data-test="error"]` |
| Cancel | `[data-test="cancel"]` → `/cart.html` |
| Continue | `[data-test="continue"]`, `input.btn_primary.cart_button` |

Validation messages: `Error: First Name is required`, `Error: Last Name is required`, `Error: Postal Code is required`.

## Checkout step two — `/checkout-step-two.html`

| Element | Selector / attribute |
| --- | --- |
| Cancel | `[data-test="cancel"]` → `/cart.html` |
| Finish | `#finish-button`, `[data-test="finish"]` (clears cart, → `/checkout-complete.html`) |

## Checkout complete — `/checkout-complete.html`

| Element | Selector / attribute |
| --- | --- |
| Back to products | `[data-test="back-to-products"]` → `/inventory.html` |

## Shared header and menu (all pages except login)

| Element | Selector / attribute |
| --- | --- |
| Cart link | `#shopping_cart_container a`, `.shopping_cart_link` |
| Cart badge | `.shopping_cart_badge`, `[data-test="shopping-cart-badge"]` |
| Open menu | `#react-burger-menu-btn` (accessible name "Open Menu") |
| Close menu | `#react-burger-cross-btn` (accessible name "Close Menu") |
| All Items | `a[aria-label="All Items"]` |
| About | `a[aria-label="About"]` |
| Reset App State | `[data-test="reset-sidebar-link"]` (clears cart, → `/inventory.html`) |
| Logout | `[data-test="logout-sidebar-link"]` (clears session and cart, → `/`) |

## Browser storage

| Key | Storage | Value |
| --- | --- | --- |
| `saucedemo.session` | `localStorage` | Username string |
| `saucedemo.cart` | `localStorage` | JSON array of product slugs |
| `saucedemo.checkout` | `sessionStorage` | JSON `{ firstName, lastName, postalCode }` |
