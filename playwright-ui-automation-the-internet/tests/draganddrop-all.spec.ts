
import { test, expect } from '@playwright/test';
import { DragAndDropPage } from '../pages/draganddrop.page';

test.describe('Drag and Drop Functionality', () => {

    test('Verify drag and drop operations and column positions', async ({ page }) => {

        const dragPage = new DragAndDropPage(page);

        // 1. Open Drag and Drop page
        await dragPage.open();

        // 2. Verify initial column headers
        expect(await dragPage.getColumnAHeader()).toBe('A');
        expect(await dragPage.getColumnBHeader()).toBe('B');

        // 3. Get initial positions
        const initialPositionA = await dragPage.getColumnAPosition();
        const initialPositionB = await dragPage.getColumnBPosition();

        expect(initialPositionA).not.toBeNull();
        expect(initialPositionB).not.toBeNull();

        // Verify column A is positioned to the left of column B
        expect(initialPositionA!.x).toBeLessThan(initialPositionB!.x);

        // 4. Drag column A to column B
        await dragPage.dragAtoB();

        // 5. Verify headers after drag and drop
        expect(await dragPage.getColumnAHeader()).toBe('B');
        expect(await dragPage.getColumnBHeader()).toBe('A');

        // 6. Verify column positions remain unchanged
        const afterFirstDragA = await dragPage.getColumnAPosition();
        const afterFirstDragB = await dragPage.getColumnBPosition();

        expect(afterFirstDragA!.x).toBe(initialPositionA!.x);
        expect(afterFirstDragB!.x).toBe(initialPositionB!.x);

        // 7. Drag column B back to column A
        await dragPage.dragBtoA();

        // 8. Verify original headers are restored
        expect(await dragPage.getColumnAHeader()).toBe('A');
        expect(await dragPage.getColumnBHeader()).toBe('B');

        // 9. Repeat drag operation
        await dragPage.dragAtoB();

        // 10. Verify final state after repeated drag
        expect(await dragPage.getColumnAHeader()).toBe('B');
        expect(await dragPage.getColumnBHeader()).toBe('A');

    });

});
