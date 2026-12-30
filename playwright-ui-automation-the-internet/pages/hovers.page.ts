
import { Page, Locator } from '@playwright/test';

export class HoversPage {

    private profileImages: Locator;

    constructor(private page: Page) {

        this.profileImages = page.locator('.figure');
    }

    // Open Hovers page
    async open() {
        await this.page.goto('/hovers');
    }

    // Get total number of profile images
    async getProfileCount() {
        return await this.profileImages.count();
    }

    // Get profile image by index
    getProfileImage(index: number) {
        return this.profileImages.nth(index);
    }

    // Hover over profile image
    async hoverOnProfile(index: number) {
        await this.profileImages.nth(index).hover();
    }

    // Get profile name
    async getProfileName(index: number) {
        return await this.profileImages.nth(index)
            .locator('h5').textContent();
    }

    // Get View profile link
    getViewProfileLink(index: number) {
        return this.profileImages.nth(index)
            .getByRole('link', { name: 'View profile' });
    }

    // Get profile link URL
    async getProfileLinkURL(index: number) {
        return await this.getViewProfileLink(index).getAttribute('href');
    }

}
