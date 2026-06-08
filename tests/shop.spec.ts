import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('Add items to cart successfully', async ({ page }) => {
  // Initialize BOTH page objects
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  // Step 1: Log in using the LoginPage blueprint
  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');

  // Step 2: Verify we landed on the inventory page
  await expect(inventoryPage.pageTitle).toHaveText('Products');

  // Step 3: Interact with the inventory page blueprint
  await inventoryPage.addBackpackToCart();
  
  // Assert that the cart badge dynamically updated to '1'
  await expect(inventoryPage.shoppingCartBadge).toHaveText('1');

  await inventoryPage.addBikeLightToCart();
  
  // Assert that the cart badge dynamically updated to '2'
  await expect(inventoryPage.shoppingCartBadge).toHaveText('2');

  // Step 4: Go to the cart
  await inventoryPage.clickCartIcon();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
});
