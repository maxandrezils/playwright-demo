import { expect, test } from "@playwright/test"
import { CheckoutStepOnePage } from "../pom/pages/checkoutStepOne.page"
import { CheckoutStepTwoPage } from "../pom/pages/checkoutStepTwo.page"
import { InventoryPage } from "../pom/pages/inventory.page"
import { LoginPage } from "../pom/pages/login.page"
import { checkoutStepOneScenarios } from "../scenarios/checkoutStepOne"

test.describe("Checkout Step one scenarios: ", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page)
        const inventoryPage = new InventoryPage(page)
        await page.goto("/")
        await loginPage.login("standard_user", "secret_sauce")
        await inventoryPage.addToCart("sauce-labs-backpack")
        await page.goto("/checkout-step-one.html")
    })

    for (const checkoutStepOneScenario of checkoutStepOneScenarios) {
        const tag = checkoutStepOneScenario.tag
            ? ` ${checkoutStepOneScenario.tag}`
            : ""
        test(`Validations: ${checkoutStepOneScenario.testCase}${tag}`, async ({
            page,
        }) => {
            const checkoutStepOne = new CheckoutStepOnePage(page)
            await checkoutStepOne.fillForm(
                checkoutStepOneScenario.firstName,
                checkoutStepOneScenario.lastName,
                checkoutStepOneScenario.postalCode,
            )
            await checkoutStepOne.clickContinueButton()
            await checkoutStepOne.expectError(
                checkoutStepOneScenario.errorMessage,
            )
            await expect(page).toHaveURL(/\/checkout-step-one\.html$/)
        })
    }

    test("Valid checkout information proceeds to overview @smoke", async ({
        page,
    }) => {
        const checkoutStepOne = new CheckoutStepOnePage(page)
        const checkoutStepTwo = new CheckoutStepTwoPage(page)
        await checkoutStepOne.fillForm("Max", "Zils", "12345")
        await checkoutStepOne.clickContinueButton()
        await expect(page).toHaveURL(/\/checkout-step-two\.html$/)
        await checkoutStepTwo.expectHeading("Checkout: Overview")
        await checkoutStepTwo.expectItemNames(["Sauce Labs Backpack"])
        await checkoutStepTwo.expectTotals("$29.99", "$2.40", "$32.39")
    })
})
