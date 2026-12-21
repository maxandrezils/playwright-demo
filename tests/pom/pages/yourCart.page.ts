import { expect, type Locator, type Page } from "@playwright/test"

export class YourCartPage {
    readonly page: Page
    readonly pageTitle: Locator
    readonly cartItems: Locator
    readonly cartItemNames: Locator
    readonly emptyState: Locator
    readonly checkoutButton: Locator
    readonly continueShoppingButton: Locator

    constructor(page: Page) {
        this.page = page
        this.pageTitle = page.locator(".page_title")
        this.cartItems = page.locator(".cart_item")
        this.cartItemNames = page.locator(".cart_item .inventory_item_name")
        this.emptyState = page.locator(".empty_state")
        this.checkoutButton = page.locator('[data-test="checkout"]')
        this.continueShoppingButton = page.locator(
            '[data-test="continue-shopping"]',
        )
    }

    async expectItemNames(names: string[]) {
        await expect(this.cartItemNames).toHaveText(names)
    }

    async expectEmpty() {
        await expect(this.emptyState).toHaveText(
            "Your cart is empty. Add some products first.",
        )
        await expect(this.cartItems).toHaveCount(0)
    }

    async removeItem(slug: string) {
        await this.page.locator(`[data-test="remove-${slug}"]`).click()
    }

    async checkout() {
        await this.checkoutButton.click()
    }

    async continueShopping() {
        await this.continueShoppingButton.click()
    }
}
