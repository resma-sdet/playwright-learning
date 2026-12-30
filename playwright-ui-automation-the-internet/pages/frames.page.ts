
import { Page, Locator } from '@playwright/test';

export class FramesPage {

    private nestedFramesLink: Locator;
    private iFrameLink: Locator;
    private pageHeading: Locator;
    private editorBody: Locator;

    constructor(private page: Page) {

        this.nestedFramesLink = page.getByRole('link', { name: 'Nested Frames' });
        this.iFrameLink = page.getByRole('link', { name: 'iFrame' });
        this.pageHeading = page.locator('h3');

        // Locate the TinyMCE editor inside the iframe
        this.editorBody = page
            .frameLocator('#mce_0_ifr')
            .locator('body#tinymce');
    }

    // Open Frames page
    async open() {
        await this.page.goto('/frames');
    }

    // Navigate to iFrame
    async openIFrame() {
        await this.iFrameLink.click();
    }

    // Navigate to Nested Frames
    async openNestedFrames() {
        await this.nestedFramesLink.click();
    }

    // Get page heading
    async getPageHeading() {
        return await this.pageHeading.textContent();
    }

    // Verify editor visibility
    async isEditorVisible() {
        return await this.editorBody.isVisible();
    }

    // Enter text inside iframe editor
    async enterEditorText(text: string) {
        await this.editorBody.fill(text);
    }

    // Get editor text
    async getEditorText() {
        return await this.editorBody.textContent();
    }

    // Clear editor text
    async clearEditorText() {
        await this.editorBody.fill('');
    }

    // Get nested frame content
    async getNestedFrameText(frameName: string) {

        const frameBody = this.page
            .frameLocator('frame[name="frame-top"]')
            .frameLocator(`frame[name="frame-${frameName}"]`)
            .locator('body');

        return await frameBody.textContent();
    }

    // Get bottom frame content
    async getBottomFrameText() {

        const bottomFrame = this.page
            .frameLocator('frame[name="frame-bottom"]')
            .locator('body');

        return await bottomFrame.textContent();
    }

    // Verify frame availability
    async getFrameCount() {
        return await this.page.locator('frame').count();
    }
}
