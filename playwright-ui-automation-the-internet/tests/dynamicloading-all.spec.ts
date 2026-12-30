
import { test, expect } from '@playwright/test';
import { DynamicLoadingPage } from '../pages/dynamicloading.page';

test.describe('Dynamic Loading Functionality', () => {

    test('Verify hidden and dynamically rendered elements', async ({ page }) => {

        const dynamicPage = new DynamicLoadingPage(page);

        // 1. Open Dynamic Loading page
        await dynamicPage.open();

        // 2. Verify both examples are available
        await expect(page.getByRole('link', {
            name: 'Example 1: Element on page that is hidden'
        })).toBeVisible();

        await expect(page.getByRole('link', {
            name: 'Example 2: Element rendered after the fact'
        })).toBeVisible();

        // 3. Open Example 1
        await dynamicPage.openExample1();

        await expect(page).toHaveURL(/dynamic_loading\/1/);

        // 4. Verify final text is initially hidden
        expect(await dynamicPage.isFinishTextVisible()).toBe(false);

        // 5. Click Start
        await dynamicPage.clickStart();

        // 6. Verify loading indicator appears
        await expect(page.locator('#loading')).toBeVisible();

        // 7. Wait until loading indicator disappears
        await dynamicPage.waitForLoadingToDisappear();

        // 8. Verify final text becomes visible
        await expect(page.locator('#finish h4')).toBeVisible();

        // 9. Verify final text
        expect(await dynamicPage.getFinishText())
            .toBe('Hello World!');

        // 10. Return to Dynamic Loading page
        await dynamicPage.open();

        // 11. Open Example 2
        await dynamicPage.openExample2();

        await expect(page).toHaveURL(/dynamic_loading\/2/);

        // 12. Verify final text is initially hidden
        expect(await dynamicPage.isFinishTextVisible()).toBe(false);

        // 13. Click Start
        await dynamicPage.clickStart();

        // 14. Verify loading indicator appears
        await expect(page.locator('#loading')).toBeVisible();

        // 15. Wait until loading indicator disappears
        await dynamicPage.waitForLoadingToDisappear();

        // 16. Verify dynamically rendered element appears
        await expect(page.locator('#finish h4')).toBeVisible();

        // 17. Verify final text
        expect(await dynamicPage.getFinishText())
            .toBe('Hello World!');

    });

});
