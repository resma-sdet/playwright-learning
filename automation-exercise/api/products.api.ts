import { APIRequestContext, expect } from '@playwright/test';

export class ProductsApi {
  constructor(private request: APIRequestContext) {}

  async getAllProducts() {
    const response = await this.request.get('https://automationexercise.com/api/productsList');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
    return body.products;
  }

  async searchProduct(name: string) {
    const response = await this.request.post('https://automationexercise.com/api/searchProduct', {
      form: { search_product: name }
    });
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    return body.products;
  }
}
