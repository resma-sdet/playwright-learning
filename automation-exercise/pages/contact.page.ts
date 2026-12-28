import { Page, expect } from '@playwright/test';

export class ContactPage {
  constructor(private page: Page) {}

  async submit(name: string, email: string, subject: string, message: string) {
    await this.page.locator('[data-qa="name"]').fill(name);
    await this.page.locator('[data-qa="email"]').fill(email);
    await this.page.locator('[data-qa="subject"]').fill(subject);
    await this.page.locator('[data-qa="message"]').fill(message);
    await this.page.locator('input[name="upload_file"]').setInputFiles({
      name: 'sample.txt', mimeType: 'text/plain', buffer: Buffer.from('Playwright test attachment')
    });
    this.page.once('dialog', dialog => dialog.accept());
    await this.page.getByRole('button', { name: /submit/i }).click();
    await expect(this.page.getByText(/success! your details have been submitted successfully/i)).toBeVisible();
  }
}
