import { test, expect } from '../fixtures/test.fixture';
import { validUser, invalidCredentials } from '../test-data/users';

test('register a new user and delete the account', async ({ home, auth, page }) => {
  await home.open();
  await home.goToSignupLogin();
  await auth.register(validUser.name, validUser.email);
  await auth.completeRegistration(validUser);
  await home.loggedInAs(validUser.name);
  await auth.deleteAccount();
});

test('show an error for invalid login credentials', async ({ home, auth, page }) => {
  await home.open();
  await home.goToSignupLogin();
  await auth.login(invalidCredentials.email, invalidCredentials.password);
  await expect(page.getByText(/your email or password is incorrect/i)).toBeVisible();
});

test('show an error when attempting signup with an existing email', async ({ home, auth, page }) => {
  await home.open();
  await home.goToSignupLogin();
  await auth.register('Existing User', 'existing@example.com');
  await expect(page.getByText(/email address already exist/i)).toBeVisible();
});
