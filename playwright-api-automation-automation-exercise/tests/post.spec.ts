
import { test, expect } from '../fixtures/account.fixture';
import { ProductsApi } from '../api/products.api';

// POST: Search products with a matching keyword
test('POST product search returns matching products', async ({ request }) => {
  const api = new ProductsApi(request);

  const { response, body } = await api.searchProduct('top');

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(body.responseCode).toBe(200);
  expect(body.products.length).toBeGreaterThan(0);
});

// POST: Search products without the required parameter
test('POST product search handles missing parameter', async ({ request }) => {
  const api = new ProductsApi(request);

  const { response, body } = await api.searchProduct();

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(400);
  expect(body.message).toContain('search_product parameter is missing');
});

// POST: Search products with an unmatched keyword
test('POST product search handles unmatched keyword', async ({ request }) => {
  const api = new ProductsApi(request);

  const { response, body } = await api.searchProduct('xyz_nonexistent_12345');

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.products).toHaveLength(0);
});

// POST: Verify login with invalid credentials
test('POST verify login rejects invalid credentials', async ({ request }) => {
  const api = new ProductsApi(request);

  const { response, body } = await api.verifyLogin(
    'invalid@example.com',
    'WrongPassword123'
  );

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(404);
  expect(body.message).toBe('User not found!');
});

// POST: Verify login with empty credentials
test('POST verify login handles empty credentials', async ({ request }) => {
  const api = new ProductsApi(request);

  const { response, body } = await api.verifyLogin('', '');

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(404);
  expect(body.message).toBe('User not found!');
});

// POST: Verify login with valid credentials from the fixture
test('POST verify login accepts valid credentials', async ({
  request,
  testAccount
}) => {
  const api = new ProductsApi(request);

  const { response, body } = await api.verifyLogin(
    testAccount.email,
    testAccount.password
  );

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.message).toContain('User exists');
});

// POST: Create a new account
test('POST create account creates a new account', async ({ request }) => {
  const api = new ProductsApi(request);

  const accountData = {
    name: 'Playwright API Test',
    email: `playwright_${Date.now()}@example.com`,
    password: 'TestPassword123',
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

  const { response, body } = await api.createAccount(accountData);

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(201);
  expect(body.message).toContain('User created!');
});
