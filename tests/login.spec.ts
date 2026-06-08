import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login Successfully', async ({ page }) => {
  // 1. Initialize your Page Object class
  const loginPage = new LoginPage(page);

  // 2. Use your POM methods instead of raw page commands
  await loginPage.navigate();
  await expect(page).toHaveTitle(/Swag Labs/);

  // 3. This one clean line replaces all the individual click and fill commands!
  await loginPage.login('standard_user', 'secret_sauce');

  // 4. Assert that you actually landed inside the application
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});