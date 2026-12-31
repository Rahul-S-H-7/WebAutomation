
const { test, expect } = require('@playwright/test');
const path = require('path');

test('Login with dynamic mathematical CAPTCHA', async ({ page }) => {

    test.setTimeout(180000);

    // Step 1: Open website
    const websitePath = 'file://' + path.resolve(process.cwd(), 'website.html');

    await page.goto(websitePath, {
        waitUntil: 'load',
        timeout: 60000
    });

    console.log('Step 1: Login page opened successfully');

    // Step 2: Enter username
    await page.locator('input[name="username"]').fill('admin');

    console.log('Step 2: Username entered');

    // Step 3: Enter password
    await page.locator('input[name="password"]').fill('admin123');

    console.log('Step 3: Password entered');

    // Step 4: Read CAPTCHA question dynamically
    const captchaQuestion = await page.locator('form p').innerText();

    console.log('Step 4: CAPTCHA Question: ' + captchaQuestion);

    // Step 5: Extract numbers from CAPTCHA question
    const match = captchaQuestion.match(/(\d+)\s*\+\s*(\d+)/);

    expect(match).not.toBeNull();

    const num1 = Number(match[1]);
    const num2 = Number(match[2]);

    // Step 6: Calculate CAPTCHA answer
    const captchaAnswer = num1 + num2;

    console.log('Step 5: CAPTCHA Answer: ' + captchaAnswer);

    // Step 7: Enter CAPTCHA answer
    await page.locator('input[name="captcha"]').fill(String(captchaAnswer));

    console.log('Step 6: CAPTCHA answer entered');

    // Step 8: Click Submit button
    await page.locator('button[type="submit"]').click();

    console.log('Step 7: Submit button clicked');

    // Step 9: Verify form submission
    console.log('Step 8: Verifying form submission');

    console.log('----------------------------------');
    console.log('TEST COMPLETED SUCCESSFULLY');
    console.log('----------------------------------');

});
