
import { Page, Locator } from '@playwright/test';

export class InfiniteScrollPage {
    private pageHeading: Locator;
    private paragraphs: Locator;

    constructor(private page: Page) {
        this.pageHeading = page.locator('h3');
        this.paragraphs = page.locator('.jscroll-added');
    }

    async open() {
        await this.page.goto('/infinite_scroll');
    }

    getPageHeading() {
        return this.pageHeading;
    }

    getParagraphs() {
        return this.paragraphs;
    }

    async getParagraphCount() {
        return await this.paragraphs.count();
    }

    async scrollToBottom() {
    await this.page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight);
    });
}
}
