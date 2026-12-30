
import { Page, Locator } from '@playwright/test';

export class FormAuthenticationPage {

    private username: Locator;
    private password: Locator;
    private loginButton: Locator;
    private logoutButton: Locator;
    private pageHeading: Locator;
    private flashMessage: Locator;
    private secureAreaHeading: Locator;

    constructor(private page: Page) {

        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('button[type="submit"]');
        this.logoutButton = page.locator('a.button');
        this.pageHeading = page.locator('h2');
        this.flashMessage = page.locator('#flash');
        this.secureAreaHeading = page.locator('h2');
    }

    async open() {
        await this.page.goto('/login');
    }

    async enterUsername(value: string) {
        await this.username.fill(value);
    }

    async enterPassword(value: string) {
        await this.password.fill(value);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async clickLogout() {
        await this.logoutButton.click();
    }

    getPageHeading() {
        return this.pageHeading;
    }

    getFlashMessage() {
        return this.flashMessage;
    }

    getSecureAreaHeading() {
        return this.secureAreaHeading;
    }

    getLogoutButton() {
        return this.logoutButton;
    }

    getUsernameField() {
        return this.username;
    }

    getPasswordField() {
        return this.password;
    }
}
