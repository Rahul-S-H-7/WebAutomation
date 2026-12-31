const { test, expect } = require('@playwright/test');

test('DemoQA practice form automation', async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form');
    console.log('Practice form opened');

    // Enter first name
    await page.locator('#firstName').fill('krish');
    console.log('First name entered');

    // Enter last name
    await page.locator('#lastName').fill('pradeep');
    console.log('Last name entered');

    // Enter email
    await page.locator('#userEmail').fill('Super@SecretPassword.com');
    console.log('Email entered');

    // Select gender
    await page.locator('label[for="gender-radio-1"]').click();
    console.log('Gender selected');

    // Enter mobile number
    await page.locator('#userNumber').fill('6589532547');
    console.log('Mobile number entered');

    // Select date of birth
    await page.locator('#dateOfBirthInput').click();
    await page.locator('.react-datepicker__day--015:not(.react-datepicker__day--outside-month)').click();

    // Enter subject
    await page.locator('#subjectsInput').fill('PCMC');
    await page.locator('#subjectsInput').press('Enter');
    console.log('Subject entered');

    // Select hobbies
    await page.locator('label[for="hobbies-checkbox-1"]').click();
    console.log('Hobby selected');

    // Enter current address
    await page.locator('#currentAddress').fill('Current Address');
    console.log('Current address entered');

    // Submit form
    await page.locator('#submit').click();
    console.log('Submit button clicked');

    // Verify successful submission
    await expect(page.locator('.modal-title'))
        .toHaveText('Thanks for submitting the form');

    console.log('Form submission verified!');

});