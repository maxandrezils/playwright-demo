import { expect, test } from "@playwright/test"
import { Header } from "../pom/components/header.page"
import { CheckoutCompletePage } from "../pom/pages/checkoutComplete.page"
import { CheckoutStepOnePage } from "../pom/pages/checkoutStepOne.page"
import { CheckoutStepTwoPage } from "../pom/pages/checkoutStepTwo.page"
import { InventoryPage } from "../pom/pages/inventory.page"
import { LoginPage } from "../pom/pages/login.page"
import { YourCartPage } from "../pom/pages/yourCart.page"
import { checkoutCompleteScenarios } from "../scenarios/checkoutComplete"

test.describe("Complete Checkout Journey Scenarios: ", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page)
        await page.goto("/")
        await loginPage.login("standard_user", "secret_sauce")
    })

    for (const checkoutCompleteScenario of checkoutCompleteScenarios) {
        const tag = checkoutCompleteScenario.tag
            ? ` ${checkoutCompleteScenario.tag}`
            : ""
        test(`${checkoutCompleteScenario.testCase}${tag}`, async ({ page }) => {
            const inventoryPage = new InventoryPage(page)
            const header = new Header(page)
            const yourCartPage = new YourCartPage(page)
            const checkoutStepOne = new CheckoutStepOnePage(page)
            const checkoutStepTwo = new CheckoutStepTwoPage(page)
            const checkoutComplete = new CheckoutCompletePage(page)
            const itemNames = checkoutCompleteScenario.items.map(
                (item) => item.name,
            )
            for (const item of checkoutCompleteScenario.items) {
                await inventoryPage.addToCart(item.item)
            }
            await header.expectCartBadgeCount(
                checkoutCompleteScenario.items.length,
            )
            await page.goto("/cart.html")
            await yourCartPage.expectItemNames(itemNames)
            await yourCartPage.checkout()
            await expect(page).toHaveURL(/\/checkout-step-one\.html$/)
            await checkoutStepOne.fillForm(
                checkoutCompleteScenario.firstName,
                checkoutCompleteScenario.lastName,
                checkoutCompleteScenario.postalCode,
            )
            await checkoutStepOne.clickContinueButton()
            await expect(page).toHaveURL(/\/checkout-step-two\.html$/)
            await checkoutStepTwo.expectHeading("Checkout: Overview")
            await checkoutStepTwo.expectItemNames(itemNames)
            await checkoutStepTwo.expectTotal(checkoutCompleteScenario.total)
            await checkoutStepTwo.finish()
            await expect(page).toHaveURL(/\/checkout-complete\.html$/)
            await checkoutComplete.expectThankYouMessage()
            await header.expectCartBadgeHidden()
            await checkoutComplete.backToInventory()
            await expect(page).toHaveURL(/\/inventory\.html$/)
            await inventoryPage.expectInventoryCount(6)
        })
    }
})
