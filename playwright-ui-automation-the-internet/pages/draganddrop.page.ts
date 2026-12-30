
import { Page, Locator } from '@playwright/test';

export class DragAndDropPage {

    private columnA: Locator;
    private columnB: Locator;

    constructor(private page: Page) {

        this.columnA = page.locator('#column-a');
        this.columnB = page.locator('#column-b');
    }

    // Open Drag and Drop page
    async open() {
        await this.page.goto('/drag_and_drop');
    }

    // Get column A header
    async getColumnAHeader() {
        return await this.columnA.locator('header').textContent();
    }

    // Get column B header
    async getColumnBHeader() {
        return await this.columnB.locator('header').textContent();
    }

    // Get column A position
    async getColumnAPosition() {
        return await this.columnA.boundingBox();
    }

    // Get column B position
    async getColumnBPosition() {
        return await this.columnB.boundingBox();
    }

    // Drag column A to column B
    async dragAtoB() {
        await this.columnA.dragTo(this.columnB);
    }

    // Drag column B to column A
    async dragBtoA() {
        await this.columnB.dragTo(this.columnA);
    }

}
