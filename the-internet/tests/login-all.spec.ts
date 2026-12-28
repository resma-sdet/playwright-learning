import { test, expect } from '../fixtures/test.fixture';
import { secureAreaCredentials, invalidCredentials } from '../test-data/credentials';

test('Verify the login page title, heading and fields', async ({ login, page }) => {
  await login.open();
  await expect(page).toHaveTitle("The Internet");
  await expect(page.getByRole('heading', { name: "Login Page" })).toBeVisible();
  await expect(page.getByLabel('Username')).toBeVisible();
  await expect(page.getByLabel('Password')).toBeVisible();
});

test('verify valid login',async({login,page})=>{
    await login.open();
    await login.login(secureAreaCredentials.username, secureAreaCredentials.password);
    await expect(page).toHaveURL(/secure/);
    await login.expectFlash(/You logged into a secure area!/);

});

test('Verify invalid login',async({login})=>{
    await login.open();
    await login.login(invalidCredentials.username, invalidCredentials.password);
    await login.expectFlash(/Your username is invalid!/);
});

test('Verify invalid password',async({login})=>{
    await login.open();
    await login.login(secureAreaCredentials.username, invalidCredentials.password);
    await login.expectFlash(/Your password is invalid!/);
});

test('Verify both fields empty',async({login})=>{
    await login.open();
    await login.login('', '');
    await login.expectFlash(/Your username is invalid!/);
});

test('Verify username/password required validation',async({login})=>{
    await login.open();
    await login.login('', secureAreaCredentials.password);
    await login.expectFlash(/Your username is invalid!/);
});

test('Verify successful logout', async ({ login, page }) => {
    await login.open();
    await login.login(secureAreaCredentials.username, secureAreaCredentials.password);
    await expect(page).toHaveURL(/secure/);
    await login.logout();
    await expect(page).toHaveURL(/login/);
});

test('verify browser Back after logout', async ({ login, page }) => {
    await login.open();
    await login.login(secureAreaCredentials.username,secureAreaCredentials.password);
    await expect(page).toHaveURL(/secure/);
    await login.logout();
    await expect(page).toHaveURL(/login/);
    // Try accessing the secure page directly
    await page.goto('https://the-internet.herokuapp.com/secure');
    // Verify redirect to login page
    await expect(page).toHaveURL(/login/);
    await expect(page.getByRole('heading', { name: 'Login Page' })).toBeVisible();
});

test('Verify session behaviour after refresh', async ({ login, page }) => {
    await login.open();
    await login.login(secureAreaCredentials.username, secureAreaCredentials.password);  
    await expect(page).toHaveURL(/secure/);
    await page.reload();
    await expect(page).toHaveURL(/secure/);     
});