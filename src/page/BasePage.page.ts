import { Page } from '@playwright/test';

/**
 * BasePage contains generic methods common to all pages
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL path
   * @param path example: '/login'
   */
  async navigateTo(path: string = '/') {
    await this.page.goto(path);
  }

  /**
   * Get the current page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Get current URL
   */
  async getPageURL(): Promise<string> {
    return this.page.url();
  }

  /**
   * Refresh the page
   */
  async refreshPage() {
    await this.page.reload();
  }
}
