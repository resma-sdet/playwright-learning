
import { test, expect } from '@playwright/test';
import { HoversPage } from '../pages/hovers.page';

test.describe('Hovers Functionality', () => {

    test('Verify profile hover details and navigation', async ({ page }) => {

        const hoversPage = new HoversPage(page);

        // 1. Open Hovers page
        await hoversPage.open();

        // 2. Verify total profile count
        expect(await hoversPage.getProfileCount()).toBe(3);

        // 3. Verify all profile images are visible
        for (let i = 0; i < 3; i++) {
            await expect(hoversPage.getProfileImage(i)).toBeVisible();
        }

        // 4. Hover over first profile
        await hoversPage.hoverOnProfile(0);

        // 5. Verify first profile name
        await expect(hoversPage.getProfileImage(0).locator('h5'))
            .toHaveText('name: user1');

        // 6. Verify View profile link
        await expect(hoversPage.getViewProfileLink(0)).toBeVisible();

        // 7. Verify first profile link URL
        expect(await hoversPage.getProfileLinkURL(0))
            .toBe('/users/1');

        // 8. Hover over second profile
        await hoversPage.hoverOnProfile(1);

        await expect(hoversPage.getProfileImage(1).locator('h5'))
            .toHaveText('name: user2');

        await expect(hoversPage.getViewProfileLink(1)).toBeVisible();

        expect(await hoversPage.getProfileLinkURL(1))
            .toBe('/users/2');

        // 9. Hover over third profile
        await hoversPage.hoverOnProfile(2);

        await expect(hoversPage.getProfileImage(2).locator('h5'))
            .toHaveText('name: user3');

        await expect(hoversPage.getViewProfileLink(2)).toBeVisible();

        expect(await hoversPage.getProfileLinkURL(2))
            .toBe('/users/3');

        // 10. Navigate to first profile
        await hoversPage.hoverOnProfile(0);

        await hoversPage.getViewProfileLink(0).click();

        await expect(page).toHaveURL(/\/users\/1$/);

        // 11. Verify profile page response
        await expect(page.locator('h1'))
            .toHaveText('Not Found');

    });

});
