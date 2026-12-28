import { test, expect } from '../fixtures/test.fixture';
import { secureAreaCredentials, invalidCredentials } from '../test-data/credentials';

test('login with valid credentials', async ({ login, page }) => {
  await login.open();
  await login.login(secureAreaCredentials.username, secureAreaCredentials.password);
  await expect(page).toHaveURL(/secure/);
  await login.expectFlash(/You logged into a secure area!/);
});

test('reject invalid   credentials', async ({ login }) => {
  await login.open();
  await login.login(invalidCredentials.username, invalidCredentials.password);
  await login.expectFlash(/Your username is invalid!/);
});

test('logout from secure area', async ({ login, page }) => {
  await login.open();
  await login.login(secureAreaCredentials.username, secureAreaCredentials.password);
  await page.getByRole('link', { name: /logout/i }).click();
  await expect(page).toHaveURL(/login/);
  await login.expectFlash(/You logged out of the secure area!/);
});
