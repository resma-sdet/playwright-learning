
import { test, expect } from '@playwright/test';
import { JavascriptAlertsPage } from '../pages/javascriptAlerts.page';

test.describe('JavaScript Alerts Functionality', () => {

    test('Verify alert, confirmation and prompt scenarios', async ({ page }) => {

        const alertsPage = new JavascriptAlertsPage(page);

        // Open JavaScript Alerts page
        await alertsPage.open();

        // 1. Verify all three buttons are visible
        const visibility = await alertsPage.areButtonsVisible();

        expect(visibility.alert).toBeTruthy();
        expect(visibility.confirm).toBeTruthy();
        expect(visibility.prompt).toBeTruthy();

        // 2. Verify all three buttons are enabled
        const enabled = await alertsPage.areButtonsEnabled();

        expect(enabled.alert).toBeTruthy();
        expect(enabled.confirm).toBeTruthy();
        expect(enabled.prompt).toBeTruthy();

        // 3. Accept JavaScript Alert
        const alertMessage = await alertsPage.acceptAlert();

        expect(alertMessage).toBe('I am a JS Alert');
        expect(await alertsPage.getResultMessage())
            .toBe('You successfully clicked an alert');

        // 4. Accept JavaScript Confirmation
        const acceptConfirmMessage = await alertsPage.acceptConfirm();

        expect(acceptConfirmMessage).toBe('I am a JS Confirm');
        expect(await alertsPage.getResultMessage())
            .toBe('You clicked: Ok');

        // 5. Dismiss JavaScript Confirmation
        const dismissConfirmMessage = await alertsPage.dismissConfirm();

        expect(dismissConfirmMessage).toBe('I am a JS Confirm');
        expect(await alertsPage.getResultMessage())
            .toBe('You clicked: Cancel');

        // 6. Enter text and accept JavaScript Prompt
        const promptMessage = await alertsPage.submitPrompt('Hello Playwright');

        expect(promptMessage).toBe('I am a JS prompt');
        expect(await alertsPage.getResultMessage())
            .toBe('You entered: Hello Playwright');

        // 7. Dismiss JavaScript Prompt
        const dismissPromptMessage = await alertsPage.dismissPrompt();

        expect(dismissPromptMessage).toBe('I am a JS prompt');
        expect(await alertsPage.getResultMessage())
            .toBe('You entered: null');

        // 8. Accept JavaScript Prompt with empty input
        const emptyPromptMessage = await alertsPage.submitPrompt('');

        expect(emptyPromptMessage).toBe('I am a JS prompt');
        expect(await alertsPage.getResultMessage())
            .toBe('You entered: ');
    });

});
