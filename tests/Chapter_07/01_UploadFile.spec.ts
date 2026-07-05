import test, { expect } from '@playwright/test'


test('Upload File', async({page}) =>{

  await page.goto('https://bakkappan.github.io/Testers-Talk-Practice-Site/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('TestersTalk');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('TestersTalk');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('#fileInput')).toBeVisible();
  await page.locator('#fileInput').setInputFiles('./uploads/upload_file.json');
  await expect(page.getByText('Selected: upload_file.json')).toBeVisible();
  


})