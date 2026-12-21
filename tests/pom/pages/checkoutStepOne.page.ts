import { expect, type Locator, type Page } from "@playwright/test"

export class CheckoutStepOnePage {
    readonly page: Page
    readonly pageTitle: Locator
    readonly firstNameInput: Locator
    readonly lastNameInput: Locator
    readonly postalCodeInput: Locator
    readonly continueButton: Locator
    readonly errorMessage: Locator

    constructor(page: Page) {
        this.page = page
        this.pageTitle = page.locator(".page_title")
        this.firstNameInput = page.locator("#first-name")
        this.lastNameInput = page.locator("#last-name")
        this.postalCodeInput = page.locator("#postal-code")
        this.continueButton = page.locator('[data-test="continue"]')
        this.errorMessage = page.locator('[data-test="error"]')
    }

    async enterFirstName(firstName: string) {
        await this.firstNameInput.fill(firstName)
    }

    async enterLastName(lastName: string) {
        await this.lastNameInput.fill(lastName)
    }

    async enterPostalCode(postalCode: string) {
        await this.postalCodeInput.fill(postalCode)
    }

    async fillForm(firstName: string, lastName: string, postalCode: string) {
        await this.enterFirstName(firstName)
        await this.enterLastName(lastName)
        await this.enterPostalCode(postalCode)
    }

    async clickContinueButton() {
        await this.continueButton.click()
    }

    async expectError(message: string) {
        await expect(this.errorMessage).toHaveText(message)
    }

    async expectHeading(text: string) {
        await expect(this.pageTitle).toHaveText(text)
    }
}
