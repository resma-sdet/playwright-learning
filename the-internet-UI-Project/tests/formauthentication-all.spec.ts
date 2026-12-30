
import { test, expect } from '@playwright/test';
import { FormAuthenticationPage } from '../pages/formauthentication.page';

test.describe('Form Authentication Functionality', () => {

    test('Verify login and logout functionality', async ({ page }) => {

        const loginPage = new FormAuthenticationPage(page);

        // 1. Open login page
        await loginPage.open();

        // 2. Verify page heading
        await expect(loginPage.getPageHeading()).toHaveText('Login Page');

        // 3. Verify username and password fields
        await expect(loginPage.getUsernameField()).toBeVisible();
        await expect(loginPage.getPasswordField()).toBeVisible();

        // 4. Enter username and password
        await loginPage.enterUsername('tomsmith');
        await loginPage.enterPassword('SuperSecretPassword!');

        // 5. Click Login
        await loginPage.clickLogin();

        // 6. Verify successful login message
        await expect(loginPage.getFlashMessage())
            .toContainText('You logged into a secure area!');

        // 7. Verify Secure Area heading
        await expect(loginPage.getSecureAreaHeading())
            .toHaveText('Secure Area');

        // 8. Verify Logout button
        await expect(loginPage.getLogoutButton()).toBeVisible();

        // 9. Click Logout
        await loginPage.clickLogout();

        // 10. Verify logout message
        await expect(loginPage.getFlashMessage())
            .toContainText('You logged out of the secure area!');

        // 11. Verify login page is displayed again
        await expect(loginPage.getPageHeading()).toHaveText('Login Page');
    });
});
