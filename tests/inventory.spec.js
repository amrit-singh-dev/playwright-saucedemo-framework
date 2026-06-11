import { test, expect } from '@playwright/test';

test('User is already logged in', async ({ page }) => {

    await page.goto('/inventory.html');

    await expect(page).toHaveURL(/inventory/);

    await expect(
        page.locator('[data-test="title"]')
    ).toHaveText('Products');

});