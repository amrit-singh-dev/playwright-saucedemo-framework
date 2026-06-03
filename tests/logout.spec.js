import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import { MenuPage } from '../pages/MenuPage.js';

import { env } from '../config/env.js';

test.describe('Logout Module', () => {

    let loginPage;
    let menuPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        menuPage = new MenuPage(page);

        await loginPage.gotoLoginPage();

    });

    test('Successful Logout @smoke @regression', async ({ page }) => {

        await loginPage.login(
            env.username,
            env.password
        );

        await expect(page).toHaveURL(/inventory/);

        await menuPage.openMenu();

        await menuPage.logout();

        await expect(
            page.locator('[data-test="login-button"]')
        ).toBeVisible();

    });

});