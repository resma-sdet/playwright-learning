import { Page } from '@playwright/test';

export async function uploadTextFile(page: Page, contents = 'Playwright upload test') {
  await page.locator('#file-upload').setInputFiles({
    name: 'upload.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from(contents)
  });
  await page.locator('#file-submit').click();
}
