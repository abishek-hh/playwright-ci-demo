import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

const USER = 'standard_user';
const PASS = 'secret_sauce';

test.describe('SauceDemo smoke', () => {
  test('valid login shows inventory', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USER, PASS);

    const inventory = new InventoryPage(page);
    await expect(inventory.title).toHaveText('Products');
  });

  test('invalid login shows error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USER, 'wrong_password');

    await expect(login.error).toContainText(/do not match/i);
  });

  test('add to cart updates badge', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USER, PASS);

    const inventory = new InventoryPage(page);
    await inventory.addFirstItemToCart();
    await expect(inventory.cartBadge).toHaveText('1');
  });

  test('sort products low to high', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USER, PASS);

    const inventory = new InventoryPage(page);
    await inventory.sortLowToHigh();

    const prices = await page.locator('.inventory_item_price').allTextContents();
    const nums = prices.map((p) => parseFloat(p.replace('$', '')));
    const sorted = [...nums].sort((a, b) => a - b);
    expect(nums).toEqual(sorted);
  });

  test('logout returns to login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USER, PASS);

    const inventory = new InventoryPage(page);
    await inventory.logout();

    await expect(login.submit).toBeVisible();
  });
});