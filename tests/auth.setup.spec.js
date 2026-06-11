import { test as setup, expect } from '@playwright/test';
import { env } from '../config/env.js';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {

  await page.goto(env.baseUrl);

  await page.locator('[data-test="username"]')
    .fill(env.username);

  await page.locator('[data-test="password"]')
    .fill(env.password);

  await page.locator('[data-test="login-button"]')
    .click();

  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({
    path: authFile
  });

});