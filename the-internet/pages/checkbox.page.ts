
import { Locator, Page } from '@playwright/test';

export class CheckboxPage {
    private checkboxes: Locator;
    private firstCheckbox: Locator;
    private secondCheckbox: Locator;

    constructor(private page: Page) {
        this.checkboxes = this.page.locator('input[type="checkbox"]');
        this.firstCheckbox = this.checkboxes.nth(0);
        this.secondCheckbox = this.checkboxes.nth(1);
    }

    // Navigate to checkbox page
    async open() {
        await this.page.goto('/checkboxes');
    }

    // Get total checkbox count
    async getCheckboxCount() {
        return await this.checkboxes.count();
    }

    // Get checkbox checked status
    async isChecked(index: number) {
        return await this.checkboxes.nth(index).isChecked();
    }

    // Select checkbox
    async selectCheckbox(index: number) {
        await this.checkboxes.nth(index).check();
    }

    // Deselect checkbox
    async deselectCheckbox(index: number) {
        await this.checkboxes.nth(index).uncheck();
    }

    async isVisible(index: number) {
        return await this.page.locator('input[type="checkbox"]').nth(index).isVisible();
    }

    async refreshPage() {
        await this.page.reload();
    }
}
