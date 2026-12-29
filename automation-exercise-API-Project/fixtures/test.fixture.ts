import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { AuthPage } from '../pages/auth.page';
import { ProductsPage } from '../pages/products.page';
import { CartPage } from '../pages/cart.page';
import { ContactPage } from '../pages/contact.page';

type Pages = {
  home: HomePage; auth: AuthPage; products: ProductsPage;
  cart: CartPage; contact: ContactPage;
};

export const test = base.extend<Pages>({
  home: async ({ page }, use) => use(new HomePage(page)),
  auth: async ({ page }, use) => use(new AuthPage(page)),
  products: async ({ page }, use) => use(new ProductsPage(page)),
  cart: async ({ page }, use) => use(new CartPage(page)),
  contact: async ({ page }, use) => use(new ContactPage(page))
});
export { expect };
