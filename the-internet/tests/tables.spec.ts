import { test, expect } from '../fixtures/test.fixture';

test('read a cell from the data table', async ({ basePage, page }) => {
  await basePage.open('/tables');
  const row = page.locator('#table1 tbody tr').filter({ hasText: 'Smith' });
  await expect(row).toContainText('John');
  await expect(row).toContainText('jsmith@gmail.com');
});
