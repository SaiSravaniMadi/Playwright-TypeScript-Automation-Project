import test, { expect } from '@playwright/test'


test('Download File', async({page}) =>{

  await page.goto('https://bakkappan.github.io/Testers-Talk-Practice-Site/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('TestersTalk');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('TestersTalk');
  await page.getByRole('button', { name: 'Login' }).click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', {name: 'Download Excel'}).click()
  ]);
 console.log('Downloaded filename : ' + download.suggestedFilename());
 await expect(download.suggestedFilename()).toBe('TestersTalk.xlsx');

 await download.saveAs('./downloads/TestersTalk1.xlsx');


})