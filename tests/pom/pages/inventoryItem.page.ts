import { expect, type Locator, type Page } from "@playwright/test"

export class InventoryItemPage {
    readonly page: Page
    readonly productName: Locator
    readonly backToProducts: Locator

    constructor(page: Page) {
        this.page = page
        this.productName = page.locator(".inventory_details_name")
        this.backToProducts = page.locator('[data-test="back-to-products"]')
    }

    async expectProductName(name: string) {
        await expect(this.productName).toHaveText(name)
    }

    async addToCart(slug: string) {
        await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click()
    }

    async removeFromCart(slug: string) {
        await this.page.locator(`[data-test="remove-${slug}"]`).click()
    }

    async expectRemoveButtonVisible(slug: string) {
        await expect(
            this.page.locator(`[data-test="remove-${slug}"]`),
        ).toBeVisible()
    }

    async expectAddButtonVisible(slug: string) {
        await expect(
            this.page.locator(`[data-test="add-to-cart-${slug}"]`),
        ).toBeVisible()
    }

    async goBackToProducts() {
        await this.backToProducts.click()
    }
}
