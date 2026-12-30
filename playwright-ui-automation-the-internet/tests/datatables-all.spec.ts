
import { test, expect } from '@playwright/test';
import { DataTablesPage } from '../pages/datatables.page';

test.describe('Data Tables Functionality', () => {

    test('Verify table data, row details and sorting', async ({ page }) => {

        const tablesPage = new DataTablesPage(page);

        // 1. Open Data Tables page
        await tablesPage.open();

        // 2. Verify both tables are visible
        await expect(tablesPage.getTable1()).toBeVisible();
        await expect(tablesPage.getTable2()).toBeVisible();

        // 3. Verify table headers
        expect(await tablesPage.getTableHeaders()).toEqual([
            'Last Name',
            'First Name',
            'Email',
            'Due',
            'Web Site',
            'Action'
        ]);

        // 4. Verify total number of rows
        expect(await tablesPage.getRowCount()).toBe(4);

        // 5. Verify all last names are available
        const lastNames = await tablesPage.getAllLastNames();

        expect(lastNames.length).toBe(4);

        // 6. Find Frank as a user
        const userDetails = await tablesPage.getUserDetails('Frank');

        // 7. Verify Frank's details
        expect(userDetails.map(value => value.replace(/\s+/g, ' ').trim())).toEqual([
           'Bach',
           'Frank',
           'fbach@yahoo.com',
            '$51.00',
          'http://www.frank.com',
            'edit delete'
    ]);

        // 8. Sort by Last Name
        // 8. Sort by Last Name (Ascending)
await tablesPage.sortByLastName();

const sortedLastNames = await tablesPage.getAllLastNames();

expect(sortedLastNames).toEqual([
    'Bach',
    'Conway',
    'Doe',
    'Smith'
]);
        // 9. Sort by Due
        await tablesPage.sortByDue();

        const dueAmounts = await tablesPage.getAllDueAmounts();

        const numericDueAmounts = dueAmounts.map(value =>
            Number(value.replace('$', ''))
        );

        expect(numericDueAmounts).toEqual(
            [...numericDueAmounts].sort((a, b) => a - b)
        );

    });

});
