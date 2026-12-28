import { test, expect } from '../fixtures/test.fixture';

test('check and uncheck checkboxes', async ({ basePage, interaction, page }) => {
  await basePage.open('/checkboxes');
  await interaction.checkFirstCheckbox();
  const second = page.locator('input[type="checkbox"]').nth(1);
  await second.uncheck();
  await expect(second).not.toBeChecked();
});

test('select an option from dropdown', async ({ basePage, interaction }) => {
  await basePage.open('/dropdown');
  await interaction.selectDropdown('2');
});
