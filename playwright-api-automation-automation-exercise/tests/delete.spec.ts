import { test, expect } from '@playwright/test';
import { ProductsApi } from '../api/products.api';

test('DELETE account rejects invalid credentials', async ({ request }) => {
  const api = new ProductsApi(request);
  const { response, body } = await api.deleteAccount(
    'invalid@example.com',
    'WrongPassword123'
  );

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(404);
  expect(body.message).toContain('Account not found');
});

// This test permanently deletes the account configured in .env.
// Use a dedicated disposable practice account only.
test.skip('DELETE account deletes the configured test account', async ({ request }) => {
  test.skip(!process.env.API_EMAIL || !process.env.API_PASSWORD,
    'Set API_EMAIL and API_PASSWORD in the root .env file.');

  const api = new ProductsApi(request);
  const { response, body } = await api.deleteAccount(
    process.env.API_EMAIL!,
    process.env.API_PASSWORD!
  );

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.message).toContain('Account deleted!');
});
