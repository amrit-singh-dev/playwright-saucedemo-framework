import { test, expect } from '../fixtures/baseTest.js';

import { LoginPage } from '../pages/LoginPage.js';

import { env } from '../config/env.js';

import loginData
from '../test-data/loginData.json'
with { type: 'json' };

loginData.forEach(data => {

  test(data.testName, async ({
    page,
    loginPage
  }) => {

    await loginPage.gotoLoginPage();

    await loginPage.login(
      data.username,
      data.password
    );

    await expect(
      page.locator('[data-test="error"]')
    ).toBeVisible();

  });

});