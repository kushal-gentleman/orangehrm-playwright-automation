import { Page } from '@playwright/test';
import { LoginPage } from 'src/page/Login.page';

export class LoginFlow {
  private loginPage: LoginPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
  }

  async loginAsValidUser(username: string, password: string) {
    await this.loginPage.open();
    await this.loginPage.login(username, password);
  }

  async loginWithInvalidUser(username: string, password: string) {
    await this.loginPage.open();
    await this.loginPage.login(username, password);
  }

  async loginWithInvalidUserValidPassword(username: string, password: string) {
    await this.loginPage.open();
    await this.loginPage.login(username, password);
  }

  async loginWithValidUserInvalidPassword(username: string, password: string) {
    await this.loginPage.open();
    await this.loginPage.login(username, password);
  }

  async loginWithEmptyUsernamePassword(username: string, password: string) {
    await this.loginPage.open();
    await this.loginPage.login(username, password);
  }
}
