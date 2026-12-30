
import { Page, Locator } from '@playwright/test';

export class DataTablesPage {

    private table1: Locator;
    private table2: Locator;

    constructor(private page: Page) {

        this.table1 = page.locator('#table1');
        this.table2 = page.locator('#table2');
    }

    // Open Data Tables page
    async open() {
        await this.page.goto('/tables');
    }

    // Get table locators
    getTable1() {
        return this.table1;
    }

    getTable2() {
        return this.table2;
    }

    // Get table headers
    async getTableHeaders() {
        return await this.table1.locator('thead th').allTextContents();
    }

    // Get total number of rows
    async getRowCount() {
        return await this.table1.locator('tbody tr').count();
    }

    // Get all last names
    async getAllLastNames() {
        return await this.table1.locator('tbody tr td:nth-child(1)')
            .allTextContents();
    }

    // Get a particular row using first name
    getUserRow(firstName: string) {
        return this.table1.locator('tbody tr').filter({
            has: this.page.locator('td').filter({ hasText: firstName })
        });
    }

    // Get user row details
    async getUserDetails(firstName: string) {
        const row = this.table1.locator('tbody tr').filter({
            has: this.page.locator('td', { hasText: firstName })
        });

        return await row.locator('td').allTextContents();
    }

    // Sort by Last Name
    async sortByLastName() {
        await this.table1.locator('th').filter({
            hasText: 'Last Name'
        }).click();
    }

    // Sort by Due
    async sortByDue() {
        await this.table1.locator('th').filter({
            hasText: 'Due'
        }).click();
    }

    // Get all Due values
    async getAllDueAmounts() {
        return await this.table1.locator('tbody tr td:nth-child(4)')
            .allTextContents();
    }
}
