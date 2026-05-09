import { Page, Locator } from "@playwright/test";
import { config } from "../config/config";

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByLabel('Email or phone');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.locator('button[type="submit"]');
  }

  async goto() {
    await this.page.goto(`${config.linkedinUrl}/login`);
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
