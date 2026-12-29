import { test, expect } from '../fixtures/test.fixture';

test('accept JavaScript alert', async ({ basePage, interaction }) => {
  await basePage.open('/javascript_alerts');
  await interaction.acceptJsAlert();
});

test('submit text in JavaScript prompt', async ({ basePage, interaction }) => {
  await basePage.open('/javascript_alerts');
  await interaction.enterPrompt('Hello Playwright');
});
