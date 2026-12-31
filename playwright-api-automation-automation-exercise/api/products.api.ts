import { APIRequestContext } from '@playwright/test';

const BASE_URL = 'https://automationexercise.com';

export class ProductsApi {
  constructor(private request: APIRequestContext) {}

  async getAllProducts() {
    const response = await this.request.get(`${BASE_URL}/api/productsList`);
    const body = await response.json();
    return { response, body };
  }

  async getAllBrands() {
    const response = await this.request.get(`${BASE_URL}/api/brandsList`);
    const body = await response.json();
    return { response, body };
  }

  async searchProduct(name?: string) {
    const response = await this.request.post(`${BASE_URL}/api/searchProduct`, {
      form: name === undefined ? {} : { search_product: name }
    });
    const body = await response.json();
    return { response, body };
  }

  async verifyLogin(email: string, password: string) {
    const response = await this.request.post(`${BASE_URL}/api/verifyLogin`, {
      form: { email, password }
    });
    const body = await response.json();
    return { response, body };
  }

  async createAccount(accountData: Record<string, string>) {
    const response = await this.request.post(`${BASE_URL}/api/createAccount`, {
      form: accountData
    });
    const body = await response.json();
    return { response, body };
  }

  async updateAccount(accountData: Record<string, string>) {
    const response = await this.request.put(`${BASE_URL}/api/updateAccount`, {
      form: accountData
    });
    const body = await response.json();
    return { response, body };
  }

  async deleteAccount(email: string, password: string) {
    const response = await this.request.delete(`${BASE_URL}/api/deleteAccount`, {
      form: { email, password }
    });
    const body = await response.json();
    return { response, body };
  }
}
