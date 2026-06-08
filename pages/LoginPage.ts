import { type Locator, type Page } from '@playwright/test';

// The word 'export' is mandatory so other files can see it!
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
  }

  async navigate() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, stringPassword: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(stringPassword);
    await this.loginButton.click();
  }
}