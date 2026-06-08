import { type Locator, type Page } from '@playwright/test'

export class InventoryPage {
    // 1. Properties: Product List
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly shoppingCartBadge: Locator;
    readonly shoppingCartLink: Locator;

    // Specific item buttons
    readonly backpackddToCartButton: Locator;
    readonly bikeLightAddToCartButton: Locator;

    // 2. Constructor: Link to the Browser
    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('.title'); // "Products" header
        this.shoppingCartBadge = page.locator('.shopping_cart_badge');
        this.shoppingCartLink = page.locator('.shopping_cart_link');

        // Using clean date-test attributes provided by Sauce Demo
        this.backpackddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.bikeLightAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        
        }

        // 3. Methods: User Actions
        async addBackpackToCart() {
            await this.backpackddToCartButton.click();
        }

        async addBikeLightToCart() {
            await this.bikeLightAddToCartButton.click();
        }

        async clickCartIcon() {
            await this.shoppingCartLink.click()
        }
    }
