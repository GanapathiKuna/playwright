import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Login.ts';
import data from "../Test_Data/Login.json"
 
test('Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(data.username, data.password);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
 
 
});