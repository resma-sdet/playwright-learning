
import { test, expect } from '@playwright/test';
import { FileDownloadPage } from '../pages/filedownload.page';
import fs from 'fs';
import path from 'path';

test.describe('File Download Functionality', () => {

    test('Verify file download scenarios', async ({ page }) => {

        const downloadPage = new FileDownloadPage(page);

        // 1. Open File Download page
        await downloadPage.open();

        // 2. Verify available files
        const availableFiles = await downloadPage.getAvailableFiles();

        expect(availableFiles.length).toBeGreaterThan(0);

        console.log('Available files:', availableFiles);

        // Create download folder
        const downloadFolder = path.join(
            process.cwd(),
            'test-results',
            'downloads'
        );

        fs.mkdirSync(downloadFolder, { recursive: true });

        // 3. Download first available file
        const firstFile = availableFiles[0];

        const firstDownload = await downloadPage.downloadFile(
            firstFile,
            downloadFolder
        );

        // 4. Verify suggested filename
        expect(firstDownload.suggestedFileName).toBe(firstFile);

        // 5. Verify file exists
        expect(fs.existsSync(firstDownload.filePath)).toBe(true);

        // 6. Verify file is not empty
        const fileStats = fs.statSync(firstDownload.filePath);

        expect(fileStats.size).toBeGreaterThan(0);

        // 7. Inspect downloaded file content
        const fileContent = fs.readFileSync(firstDownload.filePath);

        expect(fileContent.length).toBeGreaterThan(0);

        console.log('Downloaded file size:', fileStats.size);

        // 8. Find another file with a different extension
        const firstExtension = path.extname(firstFile).toLowerCase();

        const secondFile = availableFiles.find(file =>
            path.extname(file).toLowerCase() !== firstExtension
        );

        expect(secondFile).toBeDefined();

        if (!secondFile) {
            throw new Error('No file with a different extension is available.');
        }

        // 9. Download another file type
        const secondDownload = await downloadPage.downloadFile(
            secondFile,
            downloadFolder
        );

        expect(secondDownload.suggestedFileName).toBe(secondFile);
        expect(fs.existsSync(secondDownload.filePath)).toBe(true);

        // 10. Download the same file again with a different local name
        const repeatedDownload = await downloadPage.downloadFile(
            firstFile,
            downloadFolder,
            `copy-${firstFile}`
        );

        expect(repeatedDownload.suggestedFileName).toBe(firstFile);
        expect(fs.existsSync(repeatedDownload.filePath)).toBe(true);

        // Verify both downloads are saved separately
        expect(repeatedDownload.filePath).not.toBe(firstDownload.filePath);
    });
});
