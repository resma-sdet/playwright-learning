import { test, expect } from '../fixtures/test.fixture';
import { uploadTextFile } from '../utils/fileUpload';

test('upload a text file', async ({ basePage, page }) => {
  await basePage.open('/upload');
  await uploadTextFile(page);
  await expect(page.locator('#uploaded-files')).toContainText('upload.txt');
});

test('download a sample file', async ({ basePage, page }) => {
  await basePage.open('/download');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'some-file.txt' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('some-file.txt');
});
