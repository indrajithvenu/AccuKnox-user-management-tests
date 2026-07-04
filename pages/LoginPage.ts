import { Page, Locator, expect } from "@playwright/test";
import { URLS } from "../test-data/constants";

export class LoginPage {
  private page: Page;
  private usernameTextbox: Locator;
  private passwordTextbox: Locator;
  private loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameTextbox = this.page.getByPlaceholder("Username");
    this.passwordTextbox = this.page.getByPlaceholder("Password");
    this.loginButton = this.page.getByRole("button", { name: "Login" });
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameTextbox.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordTextbox.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async navigate(): Promise<void> {
        await this.page.goto(URLS.login);
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }
}
