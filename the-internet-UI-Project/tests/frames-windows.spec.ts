import { test, expect } from '../fixtures/test.fixture';

test('type text inside iframe', async ({ basePage, page }) => {
  await basePage.open('/iframe');
  const editor = page.frameLocator('#mce_0_ifr').locator('body');
  await editor.click();
  await editor.fill('Playwright iframe test');
  await expect(editor).toContainText('Playwright iframe test');
});

test('open a new browser window', async ({ basePage, page }) => {
  await basePage.open('/windows');
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Click Here' }).click();
  const popup = await popupPromise;
  await expect(popup.locator('h3')).toHaveText('New Window');
  await popup.close();
});
