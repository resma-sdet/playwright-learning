
import { Page, Locator } from '@playwright/test';

export class FileUploadPage {

    private fileInput: Locator;
    private uploadButton: Locator;
    private uploadHeading: Locator;
    private uploadedFile: Locator;

    constructor(private page: Page) {

        this.fileInput = page.locator('#file-upload');
        this.uploadButton = page.locator('#file-submit');
        this.uploadHeading = page.locator('h3');
        this.uploadedFile = page.locator('#uploaded-files');
    }

    // Open File Upload page
    async open() {
        await this.page.goto('/upload');
    }

    // Verify file input visibility
    async isFileInputVisible() {
        return await this.fileInput.isEnabled();
    }

    // Verify Upload button visibility
    async isUploadButtonVisible() {
        return await this.uploadButton.isVisible();
    }

    // Upload a file using its name, MIME type and content
    async uploadFile(name: string, mimeType: string, content: Buffer) {

        await this.fileInput.setInputFiles({
            name,
            mimeType,
            buffer: content
        });

        await this.uploadButton.click();
    }

    // Get uploaded page heading
    async getUploadHeading() {
        return await this.uploadHeading.textContent();
    }

    // Get uploaded filename
    async getUploadedFileName() {
    await this.uploadedFile.waitFor({ state: 'visible' });
    return (await this.uploadedFile.textContent())?.trim();
}
}
