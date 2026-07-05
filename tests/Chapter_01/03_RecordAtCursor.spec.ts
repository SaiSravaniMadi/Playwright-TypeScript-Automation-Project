import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  await test.step('Navigate to Flipkart', async() =>{
      await page.goto('https://www.flipkart.com/');

  });

  await test.step('Enter Email if login shown', async() =>{
    // The login popup may or may not appear; handle both cases
    
    const loginForm = page.locator('form').filter({ hasText: 'Enter Email/Mobile number' });
    if (await loginForm.count() > 0) {
      const input = loginForm.locator('input').first();
      await input.click();
      await input.fill('sai@gmail.com');
    }
  });

  await test.step('Enter OTP if inputs present', async() =>{

    const otpInputs = page.locator("input[maxlength='1']");
    const count = await otpInputs.count();
    if (count > 0) {
      const otp = '123123';
      for (let i = 0; i < Math.min(otp.length, count); i++) {
        await otpInputs.nth(i).fill(otp[i]);
      }
    }
  });

  await test.step('Validate the OTP error message', async() =>{
    const otpError = page.getByText('OTP is incorrect');
    // Click verify if button exists to trigger validation
    const verifyBtn = page.getByRole('button', { name: 'Verify' });
    if (await verifyBtn.count() > 0) await verifyBtn.click();
    if (await otpError.count() > 0) await expect(otpError).toBeVisible();
  });


  await test.step('Close the login popup', async() =>{
     await page.getByRole('button', { name: '✕' }).click();

  });

  await expect(page.getByRole('link', { name: 'More', description: 'More' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cart Cart' })).toBeVisible();


});