
import { Page, Locator } from '@playwright/test';

export class MultipleWindowsPage {

    private clickHereLink: Locator;
    private originalPageHeading: Locator;

    constructor(private page: Page) {

        this.clickHereLink = page.getByRole('link', { name: 'Click Here' });
        this.originalPageHeading = page.locator('h3');
    }

    // Open Multiple Windows page
    async open() {
        await this.page.goto('/windows');
    }

    // Get original page heading
    async getOriginalPageHeading() {
        return await this.originalPageHeading.textContent();
    }

    // Get original page heading locator
    getOriginalPageHeadingLocator() {
        return this.originalPageHeading;
    }

    // Get popup link locator
    getClickHereLink() {
        return this.clickHereLink;
    }

    // Get all open pages
    getOpenPages() {
        return this.page.context().pages();
    }

    // Open new popup and return its Page object
    async openPopup(): Promise<Page> {

        const popupPromise = this.page.waitForEvent('popup');

        await this.clickHereLink.click();

        const popup = await popupPromise;

        return popup;
    }

    // Get popup URL
    getNewWindowURL(popup: Page) {
        return popup.url();
    }

    // Get popup title
    async getNewWindowTitle(popup: Page) {
        return await popup.title();
    }

    // Get popup heading
    async getNewWindowHeading(popup: Page) {
        const newWindowHeading = popup.locator('h3');

        return await newWindowHeading.textContent();
    }

    // Close popup
    async closeNewWindow(popup: Page) {
        await popup.close();
    }

    // Check whether popup is closed
    async isNewWindowClosed(popup: Page) {
        return await popup.isClosed();
    }

}
