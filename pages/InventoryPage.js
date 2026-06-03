export class InventoryPage {

    constructor(page) {

        this.page = page;

        this.backpackAddButton =
            page.locator(
                '[data-test="add-to-cart-sauce-labs-backpack"]'
            );

        this.shoppingCart =
            page.locator(
                '[data-test="shopping-cart-link"]'
            );

        this.productsTitle =
            page.locator(
                '[data-test="title"]'
            );

    }

    async addBackpackToCart() {

        await this.backpackAddButton.click();

    }

    async openCart() {

        await this.shoppingCart.click();

    }

}