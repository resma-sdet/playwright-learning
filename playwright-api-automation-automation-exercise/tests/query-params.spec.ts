import { test, expect } from '@playwright/test';
import { HttpApi } from '../api/http.api';

const URL = 'https://httpbin.org/get';

test('GET request sends a single query parameter', async ({ request }) => {
  const api = new HttpApi(request);
  const { response, body } = await api.getWithQueryParams(URL, { search: 'playwright' });

  expect(response.status()).toBe(200);
  expect(body.args.search).toBe('playwright');
});

test('GET request sends multiple query parameters', async ({ request }) => {
  const api = new HttpApi(request);
  const { response, body } = await api.getWithQueryParams(URL, {
    search: 'playwright',
    category: 'automation'
  });

  expect(response.status()).toBe(200);
  expect(body.args).toMatchObject({
    search: 'playwright',
    category: 'automation'
  });
});

test('GET request handles an empty query parameter', async ({ request }) => {
  const api = new HttpApi(request);
  const { response, body } = await api.getWithQueryParams(URL, { search: '' });

  expect(response.status()).toBe(200);
  expect(body.args.search).toBe('');
});
