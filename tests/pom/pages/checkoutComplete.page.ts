import { expect, type Locator, type Page } from "@playwright/test"

export class CheckoutCompletePage {
    readonly page: Page
    readonly orderConfirmation: Locator
    readonly thankYouMessage: Locator
    readonly backToProducts: Locator

    constructor(page: Page) {
        this.page = page
        this.orderConfirmation = page.locator(".order_confirmation")
        this.thankYouMessage = page.locator(".thank_you_message")
        this.backToProducts = page.locator('[data-test="back-to-products"]')
    }

    async expectThankYouMessage() {
        await expect(this.thankYouMessage).toHaveText(
            "Thank you for your order!",
        )
        await expect(this.orderConfirmation).toBeVisible()
    }

    async backToInventory() {
        await this.backToProducts.click()
    }
}
