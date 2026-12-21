import { expect, test } from "@playwright/test"
import { Header } from "../pom/components/header.page"
import { InventoryPage } from "../pom/pages/inventory.page"
import { LoginPage } from "../pom/pages/login.page"
import { YourCartPage } from "../pom/pages/yourCart.page"
import { addFromInventoryScenarios } from "../scenarios/addFromInventory"

test.describe("Add From Inventory Scenarios:", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page)
        await page.goto("/")
        await loginPage.login("standard_user", "secret_sauce")
    })

    for (const addFromInventoryScenario of addFromInventoryScenarios) {
        const tag = addFromInventoryScenario.tag
            ? ` ${addFromInventoryScenario.tag}`
            : ""
        test(`Add ${addFromInventoryScenario.testCase} from inventory${tag}`, async ({
            page,
        }) => {
            const inventoryPage = new InventoryPage(page)
            const header = new Header(page)
            await inventoryPage.addToCart(addFromInventoryScenario.item)
            await inventoryPage.expectRemoveButtonVisible(
                addFromInventoryScenario.item,
            )
            await header.expectCartBadgeCount(1)
            await inventoryPage.removeFromCart(addFromInventoryScenario.item)
            await header.expectCartBadgeHidden()
        })
    }

    test("Cart badge and contents reflect multiple items @smoke", async ({
        page,
    }) => {
        const inventoryPage = new InventoryPage(page)
        const header = new Header(page)
        const yourCartPage = new YourCartPage(page)
        await inventoryPage.addToCart("sauce-labs-backpack")
        await inventoryPage.addToCart("sauce-labs-bike-light")
        await header.expectCartBadgeCount(2)
        await header.cartLink.click()
        await expect(page).toHaveURL(/\/cart\.html$/)
        await yourCartPage.expectItemNames([
            "Sauce Labs Backpack",
            "Sauce Labs Bike Light",
        ])
    })
})
