import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async expectCartHasItems() {
    await expect(this.page.locator('#cart_info')).toBeVisible();
    await expect(this.page.locator('#cart_info tbody tr').first()).toBeVisible();
  }

  async proceedToCheckout() {
    await this.page.getByText(/proceed to checkout/i).click();
  }
}
