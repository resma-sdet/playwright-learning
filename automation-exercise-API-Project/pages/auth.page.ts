import { Page, expect } from '@playwright/test';

export class AuthPage {
  constructor(private page: Page) {}

  async register(name: string, email: string) {
    await this.page.getByTestId('signup-name').fill(name);
    await this.page.getByTestId('signup-email').fill(email);
    await this.page.getByRole('button', { name: 'Signup' }).click();
  }

  async completeRegistration(data: {
    password: string; firstName: string; lastName: string; address: string;
    country: string; state: string; city: string; zipcode: string; mobile: string;
  }) {
    await expect(this.page.getByText(/enter account information/i)).toBeVisible();
    await this.page.locator('#id_gender1').check();
    await this.page.locator('#password').fill(data.password);
    await this.page.locator('#days').selectOption('10');
    await this.page.locator('#months').selectOption('5');
    await this.page.locator('#years').selectOption('1995');
    await this.page.locator('#newsletter').check();
    await this.page.locator('#optin').check();
    await this.page.locator('#first_name').fill(data.firstName);
    await this.page.locator('#last_name').fill(data.lastName);
    await this.page.locator('#address1').fill(data.address);
    await this.page.locator('#country').selectOption({ label: data.country });
    await this.page.locator('#state').fill(data.state);
    await this.page.locator('#city').fill(data.city);
    await this.page.locator('#zipcode').fill(data.zipcode);
    await this.page.locator('#mobile_number').fill(data.mobile);
    await this.page.getByRole('button', { name: /create account/i }).click();
    await expect(this.page.getByText(/account created/i)).toBeVisible();
    await this.page.getByRole('link', { name: /continue/i }).click();
  }

  async login(email: string, password: string) {
    await this.page.getByTestId('login-email').fill(email);
    await this.page.getByTestId('login-password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async logout() {
    await this.page.getByRole('link', { name: /logout/i }).click();
  }

  async deleteAccount() {
    await this.page.getByRole('link', { name: /delete account/i }).click();
    await expect(this.page.getByText(/account deleted/i)).toBeVisible();
    await this.page.getByRole('link', { name: /continue/i }).click();
  }
}
