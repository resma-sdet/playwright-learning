import { APIRequestContext } from '@playwright/test';

export class ProductsApi {
  constructor(private request: APIRequestContext) {}

  async getAllProducts() {
    const response = await this.request.get(
      'https://automationexercise.com/api/productsList'
    );

    const body = await response.json();
    return { response, body };
  }

  async searchProduct(name: string) {
    const response = await this.request.post(
      'https://automationexercise.com/api/searchProduct',
      {
        form: { search_product: name }
      }
    );

    const body = await response.json();
    return { response, body };
  }

  async updateAccount(accountData: Record<string, string>) {
    const response = await this.request.put(
      'https://automationexercise.com/api/updateAccount',
      {
        form: accountData
      }
    );

    const body = await response.json();
    return { response, body };
  }

  async deleteAccount(email: string, password: string) {
    const response = await this.request.delete(
      'https://automationexercise.com/api/deleteAccount',
      {
        form: { email, password }
      }
    );

    const body = await response.json();
    return { response, body };
  }

  async updatePartialData() {
    const response = await this.request.patch(
      'https://your-api-url.com',
      {
        data: { name: 'Updated Name' }
      }
    );

    const body = await response.json();
    return { response, body };
  }

  async fetchProducts() {
    const response = await this.request.fetch(
      'https://automationexercise.com/api/productsList',
      {
        method: 'GET'
      }
    );

    const body = await response.json();
    return { response, body };
  }

  async verifyLogin(email: string, password: string) {
  const response = await this.request.post(
    'https://automationexercise.com/api/verifyLogin',
    {
      form: {
        email,
        password
      }
    }
  );

  const body = await response.json();

  return { response, body };
}
}