
import { Page, Locator } from '@playwright/test';

export class JavascriptAlertsPage {

    private alertButton: Locator;
    private confirmButton: Locator;
    private promptButton: Locator;
    private resultMessage: Locator;

    constructor(private page: Page) {

        this.alertButton = page.getByRole('button', { name: 'Click for JS Alert' });
        this.confirmButton = page.getByRole('button', { name: 'Click for JS Confirm' });
        this.promptButton = page.getByRole('button', { name: 'Click for JS Prompt' });
        this.resultMessage = page.locator('#result');
    }

    // Open JavaScript Alerts page
    async open() {
        await this.page.goto('/javascript_alerts');
    }

    // Verify button visibility
    async areButtonsVisible() {
        return {
            alert: await this.alertButton.isVisible(),
            confirm: await this.confirmButton.isVisible(),
            prompt: await this.promptButton.isVisible()
        };
    }

    // Verify whether all three buttons are enabled
    async areButtonsEnabled() {
      return {
           alert: await this.alertButton.isEnabled(),
           confirm: await this.confirmButton.isEnabled(),
           prompt: await this.promptButton.isEnabled()
        };
    }   

   
    // Accept JavaScript Alert
    async acceptAlert() {

        let message = '';

        // Register a one-time listener for the alert
        this.page.once('dialog', async dialog => {
            message = dialog.message();
            await dialog.accept();
        });

        // Trigger the alert
        await this.alertButton.click();

        return message;
    }

    // Accept JavaScript Confirmation
    async acceptConfirm() {

        let message = '';

        this.page.once('dialog', async dialog => {
            message = dialog.message();
            await dialog.accept();
        });

        await this.confirmButton.click();

        return message;
    }

    // Dismiss JavaScript Confirmation
    async dismissConfirm() {

        let message = '';

        this.page.once('dialog', async dialog => {
            message = dialog.message();
            await dialog.dismiss();
        });

        await this.confirmButton.click();

        return message;
    }

    // Accept prompt and enter text
    async submitPrompt(text: string) {

        let message = '';

        this.page.once('dialog', async dialog => {
            message = dialog.message();
            await dialog.accept(text);
        });

        await this.promptButton.click();

        return message;
    }

    // Dismiss JavaScript Prompt
    async dismissPrompt() {

        let message = '';

        this.page.once('dialog', async dialog => {
            message = dialog.message();
            await dialog.dismiss();
        });

        await this.promptButton.click();

        return message;
    }

    // Get result message displayed on the page
    async getResultMessage() {
    return await this.resultMessage.textContent();
    }
}
