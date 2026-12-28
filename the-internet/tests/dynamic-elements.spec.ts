import { test, expect } from '../fixtures/test.fixture';

test('wait for an element to appear', async ({ basePage, page }) => {
  await basePage.open('/dynamic_loading/1');
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.locator('#finish h4')).toHaveText('Hello World', { timeout: 10_000 });
});

test('handle dynamically rendered controls', async ({ basePage, page }) => {
  await basePage.open('/dynamic_controls');
  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.locator('#message')).toHaveText("It's gone!");
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.locator('#message')).toHaveText("It's back!");
});
