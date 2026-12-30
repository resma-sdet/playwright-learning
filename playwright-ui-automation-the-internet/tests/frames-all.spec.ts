
import { test, expect } from '@playwright/test';
import { FramesPage } from '../pages/frames.page';

test.describe('Frames and iFrames Functionality', () => {

    test('Verify iframe and nested frame scenarios', async ({ page }) => {

        const framesPage = new FramesPage(page);

        // 1. Open Frames page
        await framesPage.open();

        // 2. Verify Frames page heading
        expect(await framesPage.getPageHeading()).toBe('Frames');

        // 3. Navigate to iFrame
        await framesPage.openIFrame();

        await expect(page).toHaveURL(/iframe/);

        // 4. Verify iFrame page heading
        expect(await framesPage.getPageHeading())
            .toContain('An iFrame containing');

        // 5. Verify editor is visible
        expect(await framesPage.isEditorVisible());

        // 6. Enter text inside iframe
        const enteredText = 'Learning Playwright Frames';

        await framesPage.enterEditorText(enteredText);

        expect(await framesPage.getEditorText()).toBe(enteredText);

        // 7. Clear editor text
        await framesPage.clearEditorText();

        expect(await framesPage.getEditorText()).toBe('');

        // 8. Verify parent page is still accessible
        expect(await framesPage.getPageHeading())
            .toContain('An iFrame containing');

        // 9. Navigate back to Frames page
        await framesPage.open();

        // 10. Navigate to Nested Frames
        await framesPage.openNestedFrames();

        await expect(page).toHaveURL(/nested_frames/);

        // 11. Verify nested frame availability
        expect(await framesPage.getFrameCount()).toBe(2);

        // 12. Verify left frame content
        expect(await framesPage.getNestedFrameText('left')).toContain('LEFT');

        // 13. Verify middle frame content
        expect(await framesPage.getNestedFrameText('middle')).toContain('MIDDLE');

        // 14. Verify right frame content
        expect(await framesPage.getNestedFrameText('right')).toContain('RIGHT');

        // 15. Verify bottom frame content
        expect(await framesPage.getBottomFrameText()).toContain('BOTTOM');

    });

});
