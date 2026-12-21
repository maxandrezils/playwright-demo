import { expect, type Locator, type Page } from "@playwright/test"

export class CheckoutStepTwoPage {
    readonly page: Page
    readonly pageTitle: Locator
    readonly cartItems: Locator
    readonly cartItemNames: Locator
    readonly subtotal: Locator
    readonly tax: Locator
    readonly total: Locator
    readonly finishButton: Locator
    readonly cancelLink: Locator

    constructor(page: Page) {
        this.page = page
        this.pageTitle = page.locator(".page_title")
        this.cartItems = page.locator(".cart_item")
        this.cartItemNames = page.locator(".cart_item .inventory_item_name")
        this.subtotal = page.locator("#subtotal")
        this.tax = page.locator("#tax")
        this.total = page.locator("#total")
        this.finishButton = page.locator('[data-test="finish"]')
        this.cancelLink = page.locator('[data-test="cancel"]')
    }

    async expectHeading(text: string) {
        await expect(this.pageTitle).toHaveText(text)
    }

    async expectItemNames(names: string[]) {
        await expect(this.cartItemNames).toHaveText(names)
    }

    async expectTotals(subtotal: string, tax: string, total: string) {
        await expect(this.subtotal).toHaveText(subtotal)
        await expect(this.tax).toHaveText(tax)
        await expect(this.total).toHaveText(total)
    }

    async expectTotal(total: string) {
        await expect(this.total).toHaveText(total)
    }

    async finish() {
        await this.finishButton.click()
    }

    async cancel() {
        await this.cancelLink.click()
    }
}
