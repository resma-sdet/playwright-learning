import { test, expect } from '@playwright/test';
import { HttpApi } from '../api/http.api';

const URL = 'https://httpbin.org/anything';

test('Request sends Content-Type header', async ({ request }) => {
  const api = new HttpApi(request);
  const { response, body } = await api.getWithHeaders(URL, {
    'Content-Type': 'application/json'
  });

  expect(response.status()).toBe(200);
  expect(body.headers['Content-Type'] || body.headers['Content-type']).toBeTruthy();
});

test('Request sends Accept header', async ({ request }) => {
  const api = new HttpApi(request);
  const { response, body } = await api.getWithHeaders(URL, {
    Accept: 'application/json'
  });

  expect(response.status()).toBe(200);
  expect(body.headers.Accept || body.headers.accept).toBe('application/json');
});

test('Request sends a custom header', async ({ request }) => {
  const api = new HttpApi(request);
  const { response, body } = await api.getWithHeaders(URL, {
    'X-Test-Client': 'Playwright'
  });

  expect(response.status()).toBe(200);
  expect(body.headers['X-Test-Client'] || body.headers['X-Test-Client'.toLowerCase()])
    .toBe('Playwright');
});
