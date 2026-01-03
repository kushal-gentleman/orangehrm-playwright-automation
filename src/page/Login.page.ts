import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage.page';

/**
 * LoginPage contains login page specific selectors and actions
 */
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly dashboardMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator("[name='username']");
    this.passwordInput = page.locator("[name='password']");
    this.loginButton = page.locator("[type='submit']");
    this.errorMessage = page.getByText('Invalid credentials');
    this.dashboardMessage=page.locator("[class='oxd-topbar-header-breadcrumb']");
  }

  /**
   * Navigate to login page
   */
  async open() {
    await this.navigateTo('web/index.php/auth/login');
  }

  /**
   * Fill username
   */
  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  /**
   * Fill password
   */
  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  /**
   * Click login button
   */
  async clickLogin() {
    await this.loginButton.click();
  }

  /**
   * Perform complete login action
   */
  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Verify login error message
   */
  async verifyErrorMessage(expectedMessage: string) {
    await expect(this.errorMessage).toHaveText(expectedMessage);
  }

  async verifyDashboardHeader(expectedMessage: string){
    await expect(this.dashboardMessage).toHaveText(expectedMessage);
  }

  async verifyRequiredText(required: string){
    return this.page.locator("//input[@name='"+required+"']/parent::div/following-sibling::span");
  }
}
