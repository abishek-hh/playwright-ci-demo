import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly sortSelect: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
  }

  async addFirstItemToCart() {
    await this.page.locator('.btn_inventory').first().click();
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async sortLowToHigh() {
    await this.sortSelect.selectOption('lohi');
  }

  async logout() {
    await this.page.locator('#react-burger-menu-btn').click();
    await this.page.locator('#logout_sidebar_link').click();
  }
}