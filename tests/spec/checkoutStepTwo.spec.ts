import { expect, test, type Page } from "@playwright/test"
import { Header } from "../pom/components/header.page"
import { CheckoutStepOnePage } from "../pom/pages/checkoutStepOne.page"
import { CheckoutStepTwoPage } from "../pom/pages/checkoutStepTwo.page"
import { InventoryPage } from "../pom/pages/inventory.page"
import { LoginPage } from "../pom/pages/login.page"
import { YourCartPage } from "../pom/pages/yourCart.page"
import { checkoutStepTwoScenarios } from "../scenarios/checkoutStepTwo"

const scenario = checkoutStepTwoScenarios[1]

async function proceedToOverview(page: Page) {
    const inventoryPage = new InventoryPage(page)
    const yourCartPage = new YourCartPage(page)
    const checkoutStepOne = new CheckoutStepOnePage(page)
    for (const item of scenario.items) {
        await inventoryPage.addToCart(item.item)
    }
    await page.goto("/cart.html")
    await yourCartPage.checkout()
    await checkoutStepOne.fillForm(
        scenario.firstName,
        scenario.lastName,
        scenario.postalCode,
    )
    await checkoutStepOne.clickContinueButton()
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/)
}

test.describe("Checkout Step two scenarios: ", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page)
        await page.goto("/")
        await loginPage.login("standard_user", "secret_sauce")
    })

    for (const checkoutScenario of checkoutStepTwoScenarios) {
        const tag = checkoutScenario.tag ? ` ${checkoutScenario.tag}` : ""
        test(`Overview: ${checkoutScenario.testCase}${tag}`, async ({
            page,
        }) => {
            const inventoryPage = new InventoryPage(page)
            const yourCartPage = new YourCartPage(page)
            const checkoutStepOne = new CheckoutStepOnePage(page)
            const checkoutStepTwo = new CheckoutStepTwoPage(page)
            for (const item of checkoutScenario.items) {
                await inventoryPage.addToCart(item.item)
            }
            await page.goto("/cart.html")
            await yourCartPage.checkout()
            await checkoutStepOne.fillForm(
                checkoutScenario.firstName,
                checkoutScenario.lastName,
                checkoutScenario.postalCode,
            )
            await checkoutStepOne.clickContinueButton()
            await expect(page).toHaveURL(/\/checkout-step-two\.html$/)
            await checkoutStepTwo.expectHeading("Checkout: Overview")
            await checkoutStepTwo.expectItemNames(
                checkoutScenario.items.map((item) => item.name),
            )
            await checkoutStepTwo.expectTotals(
                checkoutScenario.subtotal,
                checkoutScenario.tax,
                checkoutScenario.total,
            )
        })
    }

    test("Cancel from overview returns to cart @smoke", async ({ page }) => {
        const checkoutStepTwo = new CheckoutStepTwoPage(page)
        const yourCartPage = new YourCartPage(page)
        const header = new Header(page)
        await proceedToOverview(page)
        await checkoutStepTwo.cancel()
        await expect(page).toHaveURL(/\/cart\.html$/)
        await yourCartPage.expectItemNames(
            scenario.items.map((item) => item.name),
        )
        await header.expectCartBadgeCount(scenario.items.length)
    })
})
