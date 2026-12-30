
import { test, expect } from '@playwright/test';
import { InfiniteScrollPage } from '../pages/infinitescroll.page';

test.describe('Infinite Scroll Functionality', () => {

    test('Verify dynamically loaded content while scrolling', async ({ page }) => {

        const infiniteScrollPage = new InfiniteScrollPage(page);

        // 1. Open Infinite Scroll page
        await infiniteScrollPage.open();

        // 2. Verify page heading
        await expect(infiniteScrollPage.getPageHeading())
            .toHaveText('Infinite Scroll');

        // 3. Get initial content count
        const initialCount = await infiniteScrollPage.getParagraphCount();
        expect(initialCount).toBeGreaterThan(0);

        // 4. Scroll down for the first time
        await infiniteScrollPage.scrollToBottom();

        // 5. Scroll down again to trigger additional loading
        await page.waitForTimeout(1000);
        await infiniteScrollPage.scrollToBottom();

        // 6. Verify additional content is loaded
        await expect.poll(
            async () => await infiniteScrollPage.getParagraphCount(),
            { timeout: 10000 }
        ).toBeGreaterThan(initialCount);

        // 7. Capture final content count
        const finalCount = await infiniteScrollPage.getParagraphCount();

        // 8. Verify content count increased
        expect(finalCount).toBeGreaterThan(initialCount);

    });
});
