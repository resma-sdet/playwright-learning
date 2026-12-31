
import { test as base, expect } from '@playwright/test';
import { ProductsApi } from '../api/products.api';

type TestAccount = {
  email: string;
  password: string;
};

export const test = base.extend<{ testAccount: TestAccount }>({

  testAccount: async ({ request }, use) => {

    const api = new ProductsApi(request);

    const account: TestAccount = {
      email: `playwright_${Date.now()}@example.com`,
      password: 'TestPassword123'
    };

    const accountData = {
      name: 'Playwright API Test',
      email: account.email,
      password: account.password,
      title: 'Mr',
      birth_date: '10',
      birth_month: '5',
      birth_year: '1995',
      firstname: 'Playwright',
      lastname: 'Tester',
      company: 'Test Company',
      address1: 'Test Street',
      address2: 'Test Area',
      country: 'India',
      zipcode: '560001',
      state: 'Karnataka',
      city: 'Bangalore',
      mobile_number: '9876543210'
    };

    // Setup: Create test account
    const createResult = await api.createAccount(accountData);

    expect(createResult.response.status()).toBe(200);
    expect(createResult.body.responseCode).toBe(201);

    // Test: Make account credentials available
    await use(account);

    // Teardown: Delete test account
    const deleteResult = await api.deleteAccount(
      account.email,
      account.password
    );

    expect(deleteResult.body.responseCode).toBe(200);
  }
});

export { expect };
