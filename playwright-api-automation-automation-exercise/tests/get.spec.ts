import { test, expect } from '@playwright/test';
import { ProductsApi } from '../api/products.api';

test('GET products list returns products', async ({ request }) => {
  const api = new ProductsApi(request);
  const { response, body } = await api.getAllProducts();

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(body.responseCode).toBe(200);
  expect(body.products).toBeInstanceOf(Array);
  expect(body.products.length).toBeGreaterThan(0);
  expect(body.products[0]).toHaveProperty('name');
});

test('GET brands list returns brands', async ({ request }) => {
  const api = new ProductsApi(request);
  const { response, body } = await api.getAllBrands();

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
  expect(body.responseCode).toBe(200);
  expect(body.brands).toBeInstanceOf(Array);
  expect(body.brands.length).toBeGreaterThan(0);
});
