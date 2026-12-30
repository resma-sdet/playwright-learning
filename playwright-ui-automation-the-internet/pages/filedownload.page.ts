import { Page, Locator } from '@playwright/test';
import path from 'path';

export class FileDownloadPage {

    private downloadLinks: Locator;

    constructor(private page: Page) {
        this.downloadLinks = page.locator('#content a');
    }

    // Open File Download page
    async open() {
        await this.page.goto('/download');
    }

    // Get all available filenames
    async getAvailableFiles() {
        const files = await this.downloadLinks.allTextContents();
        return files.map(file => file.trim()).filter(Boolean);
    }

    // Download a file
    async downloadFile(fileName: string, downloadFolder: string, saveAsName?: string) {

        const [download] = await Promise.all([
            this.page.waitForEvent('download'),
            this.page.getByRole('link', { name: fileName, exact: true }).click()
        ]);

        const suggestedFileName = download.suggestedFilename();

        const filePath = path.join(
            downloadFolder,
            saveAsName || suggestedFileName
        );

        await download.saveAs(filePath);

        return {
            suggestedFileName,
            filePath
        };
    }
}
