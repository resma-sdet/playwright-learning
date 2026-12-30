
import { test, expect } from '@playwright/test';
import { MultipleWindowsPage } from '../pages/multiplewindows.page';

test.describe('Multiple Windows / Popups Functionality', () => {

    test('Verify popup handling and original page behaviour', async ({ page }) => {

        const windowsPage = new MultipleWindowsPage(page);

        // 1. Open Multiple Windows page
        await windowsPage.open();

        // 2. Verify original page heading
        expect(await windowsPage.getOriginalPageHeading())
            .toBe('Opening a new window');

        // 3. Verify link target behaviour
        await expect(windowsPage.getClickHereLink())
            .toHaveAttribute('target', '_blank');

        // 4. Verify initial number of open pages
        let pages = windowsPage.getOpenPages();

        expect(pages.length).toBe(1);

        // 5. Open popup and capture new page
        const popup = await windowsPage.openPopup();

        // 6. Verify popup URL
        await expect(popup).toHaveURL(/\/windows\/new/);

        // 7. Verify popup title
        expect(await windowsPage.getNewWindowTitle(popup))
            .toBe('New Window');

        // 8. Verify popup heading
        expect(await windowsPage.getNewWindowHeading(popup))
            .toBe('New Window');

        // 9. Get all open pages (equivalent to Selenium getWindowHandles())
        pages = windowsPage.getOpenPages();

        expect(pages.length).toBe(2);

        // 10. Identify original page and popup
        const originalPage = pages.find(p => p !== popup);

        expect(originalPage).toBeDefined();

        if (!originalPage) {
            throw new Error('Original page was not found');
        }

        const newTab = popup;

        // 11. Verify original page URL
        await expect(originalPage).toHaveURL(/\/windows$/);

        // 12. Verify new tab URL
        await expect(newTab).toHaveURL(/\/windows\/new/);

        // 13. Interact with new tab without switchTo()
        await expect(newTab.locator('h3')).toHaveText('New Window');

        // 14. Interact with original page directly
        await expect(originalPage.locator('h3'))
            .toHaveText('Opening a new window');

        // 15. Verify original page is still open
        expect(originalPage.isClosed()).toBe(false);

        // 16. Close popup
        await windowsPage.closeNewWindow(newTab);

        // 17. Verify popup is closed
        expect(windowsPage.isNewWindowClosed(newTab)).toBeTruthy();

        // 18. Verify only original page remains
        pages = windowsPage.getOpenPages();

        expect(pages.length).toBe(1);
        expect(pages[0]).toBe(originalPage);

        // 19. Verify original page remains usable
        await expect(windowsPage.getOriginalPageHeadingLocator())
            .toBeVisible();

        await expect(originalPage.locator('h3'))
            .toHaveText('Opening a new window');

    });

});
