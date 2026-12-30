import { test as base, expect } from '@playwright/test';
import { BasePage } from '../pages/base.page';
import { LoginPage } from '../pages/login.page';

type Pages = { basePage: BasePage; login: LoginPage };

export const test = base.extend<Pages>({
  basePage: async ({ page }, use) => use(new BasePage(page)),
  login: async ({ page }, use) => use(new LoginPage(page)),
  
});
export { expect };
