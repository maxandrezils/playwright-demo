import { expect, type Locator, type Page } from "@playwright/test"

export class Header {
    readonly page: Page
    readonly cartLink: Locator
    readonly cartBadge: Locator
    readonly menu: Locator
    readonly closeMenu: Locator
    readonly allItems: Locator
    readonly about: Locator
    readonly logoutButton: Locator
    readonly resetAppStateButton: Locator

    constructor(readonly page: Page) {
        this.cartLink = page.locator("#shopping_cart_container a")
        this.cartBadge = page.locator(".shopping_cart_badge")
        this.menu = page.getByRole("button", { name: "Open Menu" })
        this.closeMenu = page.locator('button[aria-label="Close Menu"]')
        this.allItems = page.locator('a[aria-label="All Items"]')
        this.about = page.locator('a[aria-label="About"]')
        this.logoutButton = page.getByRole("link", { name: "Logout" })
        this.resetAppStateButton = page.locator(
            '[data-test="reset-sidebar-link"]',
        )
    }

    async openMenu() {
        await this.menu.click()
    }

    async closeTheMenu() {
        await this.closeMenu.click()
    }

    async goToAllItems() {
        await this.openMenu()
        await this.allItems.click()
    }

    async expectCartBadgeCount(count: number) {
        await expect(this.cartBadge).toHaveText(String(count))
    }

    async expectCartBadgeHidden() {
        await expect(this.cartBadge).toBeHidden()
    }

    async logout() {
        await this.openMenu()
        await this.logoutButton.click()
    }

    async resetAppState() {
        await this.openMenu()
        await this.resetAppStateButton.click()
    }
}
