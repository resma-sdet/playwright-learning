import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async expectProductsVisible() {
    await expect(this.page.getByText(/all products/i).first()).toBeVisible();
    await expect(this.page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
  }

  async search(term: string) {
    await this.page.locator('#search_product').fill(term);
    await this.page.locator('#submit_search').click();
    await expect(this.page.getByText(/searched products/i)).toBeVisible();
  }

  async addFirstProductToCart() {
    const firstProduct = this.page.locator('.features_items .product-image-wrapper').first();
    await firstProduct.hover();
    await firstProduct.getByText(/add to cart/i).click();
    await expect(this.page.getByText(/added!/i)).toBeVisible();
  }
}
