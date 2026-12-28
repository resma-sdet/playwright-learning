import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async open() { await this.page.goto('/login'); }

  async login(username: string, password: string) {
    await this.page.locator('#username').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.getByRole('button', { name: /login/i }).click();
  }

  async expectFlash(message: RegExp) {
    await expect(this.page.locator('#flash')).toContainText(message);
  }

  async logout() {
    await this.page.getByRole('link', { name: /logout/i }).click();
  }
}
