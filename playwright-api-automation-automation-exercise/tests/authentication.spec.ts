import { test, expect } from '@playwright/test';

test('Basic authentication accepts valid credentials', async ({ request }) => {
  const credentials = Buffer.from('playwright:secret').toString('base64');
  const response = await request.get('https://httpbin.org/basic-auth/playwright/secret', {
    headers: { Authorization: `Basic ${credentials}` }
  });

  const body = await response.json();
  expect(response.status()).toBe(200);
  expect(body.authenticated).toBe(true);
  expect(body.user).toBe('playwright');
});

test('Basic authentication rejects invalid credentials', async ({ request }) => {
  const credentials = Buffer.from('playwright:wrong-password').toString('base64');
  const response = await request.get('https://httpbin.org/basic-auth/playwright/secret', {
    headers: { Authorization: `Basic ${credentials}` }
  });

  expect(response.status()).toBe(401);
});

test('Bearer token authentication accepts a valid token', async ({ request }) => {
  const response = await request.get('https://httpbin.org/bearer', {
    headers: { Authorization: 'Bearer sample-playwright-token' }
  });

  const body = await response.json();
  expect(response.status()).toBe(200);
  expect(body.authenticated).toBe(true);
  expect(body.token).toBe('sample-playwright-token');
});

test('Bearer token authentication rejects a missing token', async ({ request }) => {
  const response = await request.get('https://httpbin.org/bearer');

  expect(response.status()).toBe(401);
});

test('API key can be sent as a query parameter', async ({ request }) => {
  const response = await request.get('https://httpbin.org/get', {
    params: { api_key: 'sample-test-api-key' }
  });

  const body = await response.json();
  expect(response.status()).toBe(200);
  expect(body.args.api_key).toBe('sample-test-api-key');
});
