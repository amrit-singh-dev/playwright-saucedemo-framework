import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

import { env } from '../config/env.js';

import checkoutData from '../test-data/checkoutData.json' with { type: 'json' };

test.describe('Checkout Module', () => {

    let loginPage;
    let inventoryPage;
    let cartPage;
    let checkoutPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.gotoLoginPage();

    });

    test('Complete Purchase Flow @smoke @regression', async ({ page }) => {

        await loginPage.login(
            env.username,
            env.password
        );

        await expect(page).toHaveURL(/inventory/);

        await inventoryPage.addBackpackToCart();

        await expect(
            page.locator(
                '[data-test="remove-sauce-labs-backpack"]'
            )
        ).toBeVisible();

        await inventoryPage.openCart();

        await expect(
            cartPage.backpackItem
        ).toBeVisible();

        await cartPage.clickCheckout();

        await checkoutPage.fillCheckoutInfo(
            checkoutData.customer.firstName,
            checkoutData.customer.lastName,
            checkoutData.customer.postalCode
        );

        await checkoutPage.continueCheckout();

        await checkoutPage.finishOrder();

        await expect(
            checkoutPage.successMessage
        ).toHaveText('Thank you for your order!');

    });

});