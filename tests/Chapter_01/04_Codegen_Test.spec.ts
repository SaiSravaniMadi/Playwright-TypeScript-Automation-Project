import { test, expect } from '@playwright/test';

test('codegen test case', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.locator('form').filter({ hasText: 'Enter Email/Mobile numberBy' }).getByRole('textbox').click();
  await page.locator('form').filter({ hasText: 'Enter Email/Mobile numberBy' }).getByRole('textbox').fill('sai@gmail.com');
  await page.getByRole('button', { name: 'Request OTP' }).click();
  const otpInputs = page.locator("input[maxlength='1']");
    const count = await otpInputs.count();
    if (count > 0) {
      const otp = '123123';
      for (let i = 0; i < Math.min(otp.length, count); i++) {
        await otpInputs.nth(i).fill(otp[i]);
      }
    }
  
  await page.getByRole('button', { name: 'Verify' }).click();
  await page.getByRole('button', { name: '✕' }).click();
  await expect(page.getByRole('link', { name: 'Fashion' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Mobiles' })).toBeVisible();
});