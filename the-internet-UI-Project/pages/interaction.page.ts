import { Page, expect } from '@playwright/test';

export class InteractionPage {
  constructor(private page: Page) {}

  async checkFirstCheckbox() {
    const checkbox = this.page.locator('input[type="checkbox"]').first();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }

  async selectDropdown(value: string) {
    await this.page.locator('#dropdown').selectOption(value);
    await expect(this.page.locator('#dropdown')).toHaveValue(value);
  }

  async acceptJsAlert() {
    this.page.once('dialog', dialog => dialog.accept());
    await this.page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(this.page.locator('#result')).toHaveText('You successfully clicked an alert');
  }

  async enterPrompt(value: string) {
    this.page.once('dialog', dialog => dialog.accept(value));
    await this.page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await expect(this.page.locator('#result')).toContainText(value);
  }
}
