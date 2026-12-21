import { findProductBySlug, products } from "../data/products"

const SESSION_KEY = "saucedemo.session"
const CART_KEY = "saucedemo.cart"
const CHECKOUT_KEY = "saucedemo.checkout"

export interface CheckoutInfo {
    firstName: string
    lastName: string
    postalCode: string
}

export function getSession(): string | null {
    return localStorage.getItem(SESSION_KEY)
}

export function setSession(username: string): void {
    localStorage.setItem(SESSION_KEY, username)
}

export function clearSession(): void {
    localStorage.removeItem(SESSION_KEY)
}

export function requireAuth(): string {
    const session = getSession()
    if (!session) {
        window.location.replace("/")
    }
    return session ?? ""
}

export function getCart(): string[] {
    try {
        const raw = localStorage.getItem(CART_KEY)
        const parsed: unknown = raw ? JSON.parse(raw) : []
        return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : []
    } catch {
        return []
    }
}

function saveCart(cart: string[]): void {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

export function isInCart(slug: string): boolean {
    return getCart().includes(slug)
}

export function addToCart(slug: string): void {
    if (!findProductBySlug(slug)) return
    const cart = getCart()
    if (!cart.includes(slug)) {
        cart.push(slug)
        saveCart(cart)
    }
}

export function removeFromCart(slug: string): void {
    saveCart(getCart().filter((item) => item !== slug))
}

export function clearCart(): void {
    localStorage.removeItem(CART_KEY)
}

export function cartCount(): number {
    return getCart().length
}

export function cartSubtotal(): number {
    return getCart().reduce((total, slug) => {
        const product = findProductBySlug(slug)
        return total + (product?.price ?? 0)
    }, 0)
}

export function cartTax(): number {
    return Math.round(cartSubtotal() * 0.08 * 100) / 100
}

export function cartTotal(): number {
    return Math.round((cartSubtotal() + cartTax()) * 100) / 100
}

export function saveCheckoutInfo(info: CheckoutInfo): void {
    sessionStorage.setItem(CHECKOUT_KEY, JSON.stringify(info))
}

export function getCheckoutInfo(): CheckoutInfo | null {
    try {
        const raw = sessionStorage.getItem(CHECKOUT_KEY)
        return raw ? (JSON.parse(raw) as CheckoutInfo) : null
    } catch {
        return null
    }
}

export function cartSlugs(): string[] {
    return getCart().filter((slug) => products.some((product) => product.slug === slug))
}

export function updateCartBadge(): void {
    const link = document.querySelector<HTMLAnchorElement>(".shopping_cart_link")
    if (!link) return
    const count = cartCount()
    const existing = link.querySelector(".shopping_cart_badge")
    if (count === 0) {
        existing?.remove()
        return
    }
    if (existing) {
        existing.textContent = String(count)
    } else {
        const badge = document.createElement("span")
        badge.className = "shopping_cart_badge"
        badge.dataset.test = "shopping-cart-badge"
        badge.textContent = String(count)
        link.appendChild(badge)
    }
}
