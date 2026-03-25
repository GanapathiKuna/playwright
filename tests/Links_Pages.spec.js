import { test, expect } from '@playwright/test';

test('Verify Created link response', async ({ page }) => {
  // Step 1: Open the Links page
  await page.goto('https://www.tutorialspoint.com/selenium/practice/links.php');

  // Step 2: Click on the "Created" link
  await page.getByRole('link', { name: 'Created' }).click();

  // Step 3: Wait for response message to appear
  const responseLocator = page.locator('#linkResponse');
  await expect(responseLocator).toContainText('201 Created');
});