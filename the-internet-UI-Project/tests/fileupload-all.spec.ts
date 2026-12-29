
import { test, expect } from '@playwright/test';
import { FileUploadPage } from '../pages/fileupload.page';

test.describe('File Upload Functionality', () => {

    test('Verify file upload scenarios', async ({ page }) => {

        const uploadPage = new FileUploadPage(page);

        // 1. Open File Upload page
        await uploadPage.open();

        // 2. Verify upload controls
        expect(await uploadPage.isFileInputVisible()).toBeTruthy();
        expect(await uploadPage.isUploadButtonVisible()).toBeTruthy();

        // 3. Upload valid TXT file
        await uploadPage.uploadFile(
            'sample.txt',
            'text/plain',
            Buffer.from('This is a sample text file.')
        );

        expect(await uploadPage.getUploadHeading()).toBe('File Uploaded!');
        expect(await uploadPage.getUploadedFileName()).toBe('sample.txt');

        // 4. Upload valid PDF file
        await uploadPage.open();

        await uploadPage.uploadFile(
            'sample.pdf',
            'application/pdf',
            Buffer.from('%PDF-1.4\nSample PDF content\n%%EOF')
        );

        expect(await uploadPage.getUploadedFileName()).toBe('sample.pdf');

        // 5. Upload image file
        await uploadPage.open();

        await uploadPage.uploadFile(
            'sample.png',
            'image/png',
            Buffer.from(
                'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/7s8AAAAASUVORK5CYII=',
                'base64'
            )
        );

        expect(await uploadPage.getUploadedFileName()).toBe('sample.png');

        // 6. Upload unsupported file type (CSV)
        // The Internet application permits this file type.
        await uploadPage.open();

        await uploadPage.uploadFile(
            'sample.csv',
            'text/csv',
            Buffer.from('Name,Age\nJohn,25')
        );

        expect(await uploadPage.getUploadedFileName()).toBe('sample.csv');

        // 7. Upload filename containing spaces and special characters
        await uploadPage.open();

        const specialFileName = 'test file @#$ 2026.txt';

        await uploadPage.uploadFile(
            specialFileName,
            'text/plain',
            Buffer.from('Testing special characters in filename.')
        );

        expect(await uploadPage.getUploadedFileName()).toBe(specialFileName);
   
        // 8. Upload a larger file (5 MB)
        await uploadPage.open();

        const largeFile = Buffer.alloc(5 * 1024 * 1024, 'A');

        await uploadPage.uploadFile(
            'large-file.txt',
            'text/plain',
            largeFile
        );

        expect(await uploadPage.getUploadedFileName()).toBe('large-file.txt');

    });

});
