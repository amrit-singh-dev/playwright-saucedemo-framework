import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';

import { env } from '../config/env.js';

test.describe('Login Module', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.gotoLoginPage();

    });

    test('Valid Login @smoke @regression', async ({ page }) => {

        await loginPage.login(
            env.username,
            env.password
        );

        await expect(page).toHaveURL(/inventory/);

        await expect(
            page.locator('[data-test="title"]')
        ).toHaveText('Products');

    });

    test('Invalid Login @regression', async ({ page }) => {

        await loginPage.login(
            'wrong_user',
            'wrong_password'
        );

        await expect(
            page.locator('[data-test="error"]')
        ).toBeVisible();

    });

    test('Empty Username @regression', async ({ page }) => {

        await loginPage.login(
            '',
            env.password
        );

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText('Username is required');

    });

    test('Empty Password @regression', async ({ page }) => {

        await loginPage.login(
            env.username,
            ''
        );

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText('Password is required');

    });

});