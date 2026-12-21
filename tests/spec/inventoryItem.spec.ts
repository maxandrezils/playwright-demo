import { test } from "@playwright/test"
import { Header } from "../pom/components/header.page"
import { InventoryPage } from "../pom/pages/inventory.page"
import { InventoryItemPage } from "../pom/pages/inventoryItem.page"
import { LoginPage } from "../pom/pages/login.page"
import { inventoryItemScenarios } from "../scenarios/inventoryItemScenarios"

test.describe("Inventory Item Scenarios:", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page)
        await page.goto("/")
        await loginPage.login("standard_user", "secret_sauce")
    })

    for (const inventoryItemScenario of inventoryItemScenarios) {
        const tag = inventoryItemScenario.tag
            ? ` ${inventoryItemScenario.tag}`
            : ""
        test(`Add: ${inventoryItemScenario.testCase} from individual item screen${tag}`, async ({
            page,
        }) => {
            const inventoryPage = new InventoryPage(page)
            const inventoryItemPage = new InventoryItemPage(page)
            const header = new Header(page)
            await inventoryPage.navigateToIndividualItem(
                inventoryItemScenario.item,
            )
            await inventoryItemPage.expectProductName(
                inventoryItemScenario.testCase,
            )
            await inventoryItemPage.addToCart(inventoryItemScenario.item)
            await inventoryItemPage.expectRemoveButtonVisible(
                inventoryItemScenario.item,
            )
            await header.expectCartBadgeCount(1)
        })
    }

    for (const inventoryItemScenario of inventoryItemScenarios) {
        const tag = inventoryItemScenario.tag
            ? ` ${inventoryItemScenario.tag}`
            : ""
        test(`Remove: ${inventoryItemScenario.testCase} from individual item screen${tag}`, async ({
            page,
        }) => {
            const inventoryPage = new InventoryPage(page)
            const inventoryItemPage = new InventoryItemPage(page)
            const header = new Header(page)
            await inventoryPage.navigateToIndividualItem(
                inventoryItemScenario.item,
            )
            await inventoryItemPage.addToCart(inventoryItemScenario.item)
            await header.expectCartBadgeCount(1)
            await inventoryItemPage.removeFromCart(inventoryItemScenario.item)
            await inventoryItemPage.expectAddButtonVisible(
                inventoryItemScenario.item,
            )
            await header.expectCartBadgeHidden()
        })
    }
})
