import { test, expect } from '@playwright/test';
const { chromium } = require('playwright');

test('web login',async () => {
  // Launch Microsoft Edge
  const browser = await chromium.launch({
    channel: 'msedge', // This tells Playwright to use Edge
    headless: false     // Set to true if you want headless mode
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  // Navigate to a site
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Do something on the page
  //console.log(await page.title());
  //Select the "Male" radio button
  await page.locator('//input[@id="male"]').click();
  // Example: Select "Sunday" checkbox

  //const checklocators ('//input[@id="sunday"]','//input[@id="monday"]','//input[@id="tuesday"]','//input[@id="wednesday"]').check();

  // Array of checkbox values you want to select
  const days = ['sunday', 'monday', 'tuesday', 'wednesday'];

  // Loop through each value and select the checkbox
  for (const day of days)
    
    {
    await page.check(`input[value="${day}"]`);
    const checked = await page.isChecked(`input[value="${day}"]`);
    console.log(`${day} selected:`, checked);
  }

  await browser.close();
})