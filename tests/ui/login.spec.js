const { test, expect } = require('@playwright/test');

test.describe('Login Tests', () => {
    test('Valid user should login successfully', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page).toHaveURL('/inventory');
    });
});