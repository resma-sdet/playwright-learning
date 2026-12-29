import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('/');
    await expect(this.page).toHaveTitle(/Automation Exercise/i);
    await expect(this.page.locator('body')).toBeVisible();
  }

  async goToSignupLogin() {
    await this.page.getByRole('link', { name: /signup \/ login/i }).click();
  }

  async goToProducts() {
    await this.page.getByRole('link', { name: /products/i }).click();
  }

  async goToCart() {
    await this.page.getByRole('link', { name: /cart/i }).click();
  }

  async goToContactUs() {
    await this.page.getByRole('link', { name: /contact us/i }).click();
  }

  async loggedInAs(name: string) {
    await expect(this.page.getByText(`Logged in as ${name}`)).toBeVisible();
  }
}
