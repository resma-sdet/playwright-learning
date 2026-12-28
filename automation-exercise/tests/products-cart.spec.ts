import { test, expect } from '../fixtures/test.fixture';

test('view products and search for a product', async ({ home, products, page }) => {
  await home.open();
  await home.goToProducts();
  await products.expectProductsVisible();
  await products.search('Blue Top');
  await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
});

test('add a product to the cart', async ({ home, products, cart }) => {
  await home.open();
  await home.goToProducts();
  await products.addFirstProductToCart();
  await home.goToCart();
  await cart.expectCartHasItems();
});
