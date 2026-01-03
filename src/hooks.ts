// src/hooks.ts
import { test as base, Page } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from './page/Login.page';
import { getPassword, getUsername } from '@utils/envHelper';

dotenv.config();

type MyFixtures = {
  loginPage: LoginPage;
  page: Page;
};

export const test = base.extend<MyFixtures>({
  // Override page fixture to perform login automatically
  page: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    // Open login page and perform login
    await loginPage.open();
    await loginPage.login(getUsername(), getPassword());

    // Use the page in the test
    await use(page);

    // Optional: perform logout after test
    // await loginPage.logout(); 
  },

  // Provide loginPage fixture if you need it directly in tests
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

export { expect } from '@playwright/test';
