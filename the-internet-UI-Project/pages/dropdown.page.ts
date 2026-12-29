
import { Page, Locator } from '@playwright/test';

export class DropdownPage {

    private dropdown: Locator;

    constructor(private page: Page) {
        this.dropdown = this.page.locator('#dropdown');
    }

    // Navigate to dropdown page
    async open() {
        await this.page.goto('/dropdown');
    }

    // Verify dropdown visibility
    async isVisible() {
        return await this.dropdown.isVisible();
    }

    // Verify dropdown enabled state
    async isEnabled() {
        return await this.dropdown.isEnabled();
    }

    // Get selected option value
    async getSelectedValue() {
        return await this.dropdown.inputValue();
    }

    // Get selected option label
    async getSelectedLabel() {
        return await this.dropdown.locator('option:checked').textContent();
    }

    // Get all available options
    async getAvailableOptions() {
        return await this.dropdown.locator('option').allTextContents();
    }

    // Select dropdown option
   async selectOption(value: string, timeout = 30000) {
    return await this.dropdown.selectOption(value, { timeout });
    }
}
