import { test as base, expect } from '@playwright/test';
import { BasePage } from '../pages/base.page';
import { LoginPage } from '../pages/login.page';
import { InteractionPage } from '../pages/interaction.page';

type Pages = { basePage: BasePage; login: LoginPage; interaction: InteractionPage };

export const test = base.extend<Pages>({
  basePage: async ({ page }, use) => use(new BasePage(page)),
  login: async ({ page }, use) => use(new LoginPage(page)),
  interaction: async ({ page }, use) => use(new InteractionPage(page))
});
export { expect };
