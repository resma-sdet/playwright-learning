
import { test, expect } from '../fixtures/account.fixture';
import { ProductsApi } from '../api/products.api';

// PUT: Update account with invalid credentials
test('PUT update account rejects invalid credentials', async ({ request }) => {
  const api = new ProductsApi(request);

  const accountData = {
    email: 'invalid@example.com',
    password: 'WrongPassword123',
    name: 'Updated Test User'
  };

  const { response, body } = await api.updateAccount(accountData);

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(404);
  expect(body.message).toContain('Account not found');
});

// PUT: Update account with valid credentials from the fixture
test('PUT update account updates an existing account', async ({
  request,
  testAccount
}) => {
  const api = new ProductsApi(request);

  const accountData = {
    email: testAccount.email,
    password: testAccount.password,
    name: 'Playwright Updated User',
    title: 'Mr',
    birth_date: '10',
    birth_month: '5',
    birth_year: '1995',
    firstname: 'Playwright',
    lastname: 'Tester',
    company: 'Test Company',
    address1: 'Updated Street',
    address2: 'Test Area',
    country: 'India',
    zipcode: '560001',
    state: 'Karnataka',
    city: 'Bangalore',
    mobile_number: '9876543210'
  };

  const { response, body } = await api.updateAccount(accountData);

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.message).toContain('User updated!');
});
