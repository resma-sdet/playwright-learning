
import { Page, Locator } from '@playwright/test';

export class DynamicLoadingPage {

    private example1Link: Locator;
    private example2Link: Locator;
    private startButton: Locator;
    private loadingIndicator: Locator;
    private finishText: Locator;

    constructor(private page: Page) {

        this.example1Link = page.getByRole('link', {
            name: 'Example 1: Element on page that is hidden'
        });

        this.example2Link = page.getByRole('link', {
            name: 'Example 2: Element rendered after the fact'
        });

        this.startButton = page.locator('#start button');
        this.loadingIndicator = page.locator('#loading');
        this.finishText = page.locator('#finish h4');
    }

    // Open Dynamic Loading page
    async open() {
        await this.page.goto('/dynamic_loading');
    }

    // Open Example 1
    async openExample1() {
        await this.example1Link.click();
    }

    // Open Example 2
    async openExample2() {
        await this.example2Link.click();
    }

    // Click Start button
    async clickStart() {
        await this.startButton.click();
    }

    // Check loading indicator visibility
    async isLoadingVisible() {
        return await this.loadingIndicator.isVisible();
    }

    // Wait until loading indicator disappears
    async waitForLoadingToDisappear() {
        await this.loadingIndicator.waitFor({ state: 'hidden' });
    }

    // Check final text visibility
    async isFinishTextVisible() {
        return await this.finishText.isVisible();
    }

    // Get final text
    async getFinishText() {
        return await this.finishText.textContent();
    }

}
