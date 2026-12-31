
import { test, expect } from '@playwright/test';
import { ProductsApi } from '../api/products.api';

test('GET products list API returns products', async ({ request }) => {

  const api = new ProductsApi(request);

  const { response, body } = await api.getAllProducts();

  // HTTP response assertions
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  // Response body assertions
  expect(body.responseCode).toBe(200);
  expect(body.products.length).toBeGreaterThan(0);
  expect(body.products[0]).toHaveProperty('name');

  // Response headers assertions
  expect(response.headers()['content-type']).toContain('text/html');

  // Response url assertions
  expect(response.url()).toContain('/api/productsList');

  // Validate first product details
  expect(body.products[0]).toHaveProperty('id');
  expect(body.products[0]).toHaveProperty('name');
  expect(body.products[0]).toHaveProperty('price');
  expect(body.products[0]).toHaveProperty('brand');

  // Validate products array
  expect(body.products).toBeInstanceOf(Array);
  expect(body.products.length).toBeGreaterThan(0);

  // Validate product names
  const productNames = body.products.map(
  (product: { name: string }) => product.name
);

  expect(productNames).toContain('Blue Top');
  
  expect(body).toMatchObject({
  responseCode: 200,
  products: expect.any(Array)});

});

test('POST product search API returns matching products', async ({ request }) => {

  const api = new ProductsApi(request);

  const { response, body } = await api.searchProduct('top');

  // HTTP response assertions
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  // Temporarily inspect the API response
  console.log('Missing parameter response:', body);

  // Response body assertions
  expect(body.responseCode).toBe(200);
  expect(body.products.length).toBeGreaterThan(0);

});

test('POST product search API handles missing parameter', async ({ request }) => {

  const api = new ProductsApi(request);

  const { response, body } = await api.searchProduct(undefined!);

  // HTTP response assertions
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  // API response body assertions
  expect(body.responseCode).toBe(400);
  expect(body.message).toContain('search_product parameter is missing');

});

test('POST verify login API rejects invalid credentials', async ({ request }) => {

  const api = new ProductsApi(request);

  const { response, body } = await api.verifyLogin(
    'invalid@example.com',
    'WrongPassword123'
  );

  // HTTP response assertions
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  // API response body assertions
  expect(body.responseCode).toBe(404);
  expect(body.message).toContain('User not found');

});

test('PUT update existing user account', async ({ request }) => {
  const api = new ProductsApi(request);
  console.log('Email loaded:', !!process.env.API_EMAIL);
  console.log('Password loaded:', !!process.env.API_PASSWORD);
  const accountData = {
    name: 'Test User Updated',
    email: process.env.API_EMAIL!,
    password: process.env.API_PASSWORD!,
    title: 'Mr',
    birth_date: '10',
    birth_month: '5',
    birth_year: '1995',
    firstname: 'Test',
    lastname: 'User',
    company: 'Test Company',
    address1: 'Test Address',
    address2: 'Test Address 2',
    country: 'India',
    zipcode: '560001',
    state: 'Karnataka',
    city: 'Bangalore',
    mobile_number: '9876543210'
  };

  const { response, body } = await api.updateAccount(accountData);
  console.log('PUT response body:', body);
  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.message).toContain('User updated');
});

test('DELETE existing user account', async ({ request }) => {
  const api = new ProductsApi(request);

  const { response, body } = await api.deleteAccount(
    process.env.API_EMAIL!,
    process.env.API_PASSWORD!
  );
  console.log('DELETE response body:', body);
  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.message).toContain('Account deleted');
});

test('FETCH products list API', async ({ request }) => {
  const api = new ProductsApi(request);

  const { response, body } = await api.fetchProducts();

  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.products.length).toBeGreaterThan(0);
});
