
import { test, expect } from '@playwright/test';
import { CheckboxPage } from '../pages/checkbox.page';

test.describe('Checkbox Functionality', () => {

    test('Verify checkbox count and visibility', async ({ page }) => {
        const checkbox = new CheckboxPage(page);

        await checkbox.open();

        expect(await checkbox.getCheckboxCount()).toBe(2);

        expect(await checkbox.isVisible(0)).toBeTruthy();
        expect(await checkbox.isVisible(1)).toBeTruthy();
    });

    test('Verify initial checkbox checked and unchecked state', async ({ page }) => {
        const checkbox = new CheckboxPage(page);

        await checkbox.open();

        expect(await checkbox.isChecked(0)).toBe(false);
        expect(await checkbox.isChecked(1)).toBe(true);
    });

    test('Verify selecting checkbox 1', async ({ page }) => {
        const checkbox = new CheckboxPage(page);

        await checkbox.open();

        await checkbox.selectCheckbox(0);

        expect(await checkbox.isChecked(0)).toBe(true);
    });

    test('Verify deselecting checkbox 2', async ({ page }) => {
        const checkbox = new CheckboxPage(page);

        await checkbox.open();

        await checkbox.deselectCheckbox(1);

        expect(await checkbox.isChecked(1)).toBe(false);
    });

    test('Verify selecting both checkboxes', async ({ page }) => {
        const checkbox = new CheckboxPage(page);

        await checkbox.open();

        await checkbox.selectCheckbox(0);
        await checkbox.selectCheckbox(1);

        expect(await checkbox.isChecked(0)).toBe(true);
        expect(await checkbox.isChecked(1)).toBe(true);
    });

    test('Verify deselecting both checkboxes', async ({ page }) => {
        const checkbox = new CheckboxPage(page);

        await checkbox.open();

        await checkbox.deselectCheckbox(0);
        await checkbox.deselectCheckbox(1);

        expect(await checkbox.isChecked(0)).toBe(false);
        expect(await checkbox.isChecked(1)).toBe(false);
    });

    test('Verify checkbox state after refresh', async ({ page }) => {
        const checkbox = new CheckboxPage(page);

        await checkbox.open();

        await checkbox.selectCheckbox(0);
        await checkbox.deselectCheckbox(1);

        await checkbox.refreshPage();

        expect(await checkbox.isChecked(0)).toBe(false);
        expect(await checkbox.isChecked(1)).toBe(true);
    });

});
