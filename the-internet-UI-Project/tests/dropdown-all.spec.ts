
import { test, expect } from '@playwright/test';
import { DropdownPage } from '../pages/dropdown.page.js';

test.describe('Dropdown Functionality', () => {

    test('Verify all dropdown scenarios', async ({ page }) => {

        const dropdown = new DropdownPage(page);

        // Step 1: Open dropdown page
        await dropdown.open();

        // Step 2: Verify dropdown visibility
        expect(await dropdown.isVisible()).toBeTruthy();

        // Step 3: Verify dropdown enabled state
        expect(await dropdown.isEnabled()).toBeTruthy();

        // Step 4: Verify default selected option
        expect(await dropdown.getSelectedValue()).toBe('');

        expect(await dropdown.getSelectedLabel())
            .toContain('Please select an option');

        // Step 5: Verify available options
        const options = await dropdown.getAvailableOptions();

        expect(options).toEqual([
            'Please select an option',
            'Option 1',
            'Option 2'
        ]);

        // Step 6: Select Option 1
        await dropdown.selectOption('1');

        // Step 7: Verify Option 1 value and label
        expect(await dropdown.getSelectedValue()).toBe('1');

        expect(await dropdown.getSelectedLabel()).toContain('Option 1');

        // Step 8: Select Option 2
        await dropdown.selectOption('2');

        // Step 9: Verify Option 2 value and label
        expect(await dropdown.getSelectedValue()).toBe('2');

        expect(await dropdown.getSelectedLabel()).toContain('Option 2');

        // Step 10: Change selection from Option 1 to Option 2
        await dropdown.selectOption('1');

        expect(await dropdown.getSelectedValue()).toBe('1');

        await dropdown.selectOption('2');

        // Step 11: Verify final selection
        expect(await dropdown.getSelectedValue()).toBe('2');

        expect(await dropdown.getSelectedLabel()).toContain('Option 2');

       // Step 12: Verify invalid selection handling
        await expect(dropdown.selectOption('3', 1000)).rejects.toThrow();
    });

});
