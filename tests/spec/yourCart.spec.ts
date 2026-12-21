import { expect, test } from "@playwright/test"
import { Header } from "../pom/components/header.page"
import { CheckoutStepOnePage } from "../pom/pages/checkoutStepOne.page"
import { InventoryPage } from "../pom/pages/inventory.page"
import { LoginPage } from "../pom/pages/login.page"
import { YourCartPage } from "../pom/pages/yourCart.page"
import { yourCartScenarios } from "../scenarios/yourCart"

test.describe("Your Cart Scenarios:", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page)
        await page.goto("/")
        await loginPage.login("standard_user", "secret_sauce")
    })

    test("Empty cart shows empty state and blocks checkout @smoke", async ({
        page,
    }) => {
        const yourCartPage = new YourCartPage(page)
        await page.goto("/cart.html")
        await expect(yourCartPage.pageTitle).toHaveText("Your Cart")
        await yourCartPage.expectEmpty()
        await yourCartPage.checkout()
        await expect(page).toHaveURL(/\/cart\.html$/)
        await yourCartPage.expectEmpty()
    })

    test("Continue Shopping returns to inventory @smoke", async ({ page }) => {
        const yourCartPage = new YourCartPage(page)
        const inventoryPage = new InventoryPage(page)
        await page.goto("/cart.html")
        await yourCartPage.continueShopping()
        await expect(page).toHaveURL(/\/inventory\.html$/)
        await inventoryPage.expectInventoryCount(6)
    })

    for (const yourCartScenario of yourCartScenarios) {
        const tag = yourCartScenario.tag ? ` ${yourCartScenario.tag}` : ""
        test(`Cart: ${yourCartScenario.testCase}${tag}`, async ({ page }) => {
            const inventoryPage = new InventoryPage(page)
            const yourCartPage = new YourCartPage(page)
            const header = new Header(page)
            await inventoryPage.addToCart(yourCartScenario.item)
            await header.cartLink.click()
            await yourCartPage.expectItemNames([yourCartScenario.name])
            await header.expectCartBadgeCount(1)
            await yourCartPage.removeItem(yourCartScenario.item)
            await yourCartPage.expectEmpty()
            await header.expectCartBadgeHidden()
        })
    }

    test("Checkout with items proceeds to checkout information @smoke", async ({
        page,
    }) => {
        const inventoryPage = new InventoryPage(page)
        const yourCartPage = new YourCartPage(page)
        const checkoutStepOnePage = new CheckoutStepOnePage(page)
        await inventoryPage.addToCart("sauce-labs-backpack")
        await page.goto("/cart.html")
        await yourCartPage.checkout()
        await expect(page).toHaveURL(/\/checkout-step-one\.html$/)
        await checkoutStepOnePage.expectHeading("Checkout: Your Information")
    })
})
