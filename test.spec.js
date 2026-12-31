
const { test, expect } = require('@playwright/test');

test('login automation', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/login');
    console.log('Login page opened');

    await page.locator('#username').fill('tomsmith');
    console.log('Username entered');

    await page.locator('#password').fill('SuperSecretPassword!');
    console.log('Password entered');

    await page.locator('button[type="submit"]').click();
    console.log('Login button clicked');

    await expect(page.locator('#flash'))
        .toContainText('You logged into a secure area!');

    console.log('Success message verified!');

    await expect(page.locator('a[href="/logout"]'))
        .toBeVisible();

    console.log('Logout button verified!');
});
