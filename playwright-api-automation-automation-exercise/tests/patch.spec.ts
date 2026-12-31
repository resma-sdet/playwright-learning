import { test, expect } from '@playwright/test';
import { HttpApi } from '../api/http.api';

const PATCH_URL = 'https://jsonplaceholder.typicode.com/posts/1';

test('PATCH updates a single field', async ({ request }) => {
  const api = new HttpApi(request);
  const { response, body } = await api.patchResource(PATCH_URL, { title: 'Updated title' });

  expect(response.status()).toBe(200);
  expect(body.title).toBe('Updated title');
});

test('PATCH updates multiple fields', async ({ request }) => {
  const api = new HttpApi(request);
  const payload = { title: 'Updated title', body: 'Updated body' };
  const { response, body } = await api.patchResource(PATCH_URL, payload);

  expect(response.status()).toBe(200);
  expect(body).toMatchObject(payload);
});

test('PATCH sends an empty payload', async ({ request }) => {
  const api = new HttpApi(request);
  const { response, body } = await api.patchResource(PATCH_URL, {});

  expect(response.status()).toBe(200);
  expect(body).toHaveProperty('id', 1);
});
