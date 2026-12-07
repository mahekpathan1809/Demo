import { test, expect } from '@playwright/test';

test('OrangeHRM Login Test', async ({ page }) => {

    // Launch OrangeHRM application
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Enter Username
    await page.locator('input[name="username"]').fill('Admin');

    // Enter Password
    await page.locator('input[name="password"]').fill('admin123');

    // Click on Login button
    await page.locator('button[type="submit"]').click();

    // Verify Dashboard URL
    await expect(page).toHaveURL(/dashboard/);

    // Verify Dashboard text
    await expect(page.locator('//h6[text()="Dashboard"]')).toBeVisible();

});