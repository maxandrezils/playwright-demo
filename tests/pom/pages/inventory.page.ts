import { expect, type Locator, type Page } from "@playwright/test"

export class InventoryPage {
    readonly page: Page
    readonly pageTitle: Locator
    readonly inventoryItems: Locator
    readonly inventoryItemNames: Locator
    readonly productSortContainer: Locator

    constructor(page: Page) {
        this.page = page
        this.pageTitle = page.locator(".page_title")
        this.inventoryItems = page.locator(".inventory_item")
        this.inventoryItemNames = page.locator(".inventory_item_name")
        this.productSortContainer = page.locator(
            '[data-test="product_sort_container"]',
        )
    }

    async expectInventoryCount(count: number) {
        await expect(this.inventoryItems).toHaveCount(count)
    }

    async selectProductSortBy(value: string) {
        await this.productSortContainer.selectOption(value)
    }

    async assertFirstElementHasHeading(value: string) {
        await expect(this.inventoryItemNames.first()).toHaveText(value)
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

    async navigateToIndividualItem(slug: string) {
        await this.inventoryItems
            .filter({
                has: this.page.locator(`[data-test="add-to-cart-${slug}"]`),
            })
            .locator(".inventory_item_name")
            .click()
    }
}
