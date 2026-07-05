// Import playwright module

import { test, expect } from '@playwright/test'

test('first test', async ({ page }) => {
    // Go to URL
    await page.goto('https://google.com/')

    // Search with keywords
    await page.getByRole('combobox', { name: 'Search' }).fill('testautomationpractice')
    await page.getByRole('combobox', { name: 'Search' }).press('Enter')

    // Click the playlist
    await page.getByRole('link', { name: 'https://testautomationpractice.blogspot.com/' }).first().click()

    // Validate the web page title
    await expect(page).toHaveTitle('Automation Testing Practice')
})

