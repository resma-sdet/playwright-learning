import { test, expect } from '@playwright/test';
import { ProductsApi } from '../api/products.api';

test('GET products list API returns products', async ({ request }) => {
  const api = new ProductsApi(request);
  const products = await api.getAllProducts();
  expect(products[0]).toHaveProperty('name');
});

test('POST product search API returns matching products', async ({ request }) => {
  const api = new ProductsApi(request);
  const products = await api.searchProduct('top');
  expect(products.length).toBeGreaterThan(0);
});
