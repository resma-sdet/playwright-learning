import { Page, expect } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async open(path = '/') {
    await this.page.goto(path);
    await expect(this.page.locator('h1')).toBeVisible();
  }

  async navigateTo(linkName: string) {
    await this.page.getByRole('link', { name: linkName, exact: true }).click();
  }
}
