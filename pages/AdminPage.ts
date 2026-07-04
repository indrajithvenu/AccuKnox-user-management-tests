import { Page, Locator, expect } from "@playwright/test";

export class AdminPage {
  private page: Page;
  private adminMenu: Locator;
  private adminHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.adminMenu = this.page.getByRole("link", { name: "Admin" });
    this.adminHeading = this.page.getByRole("heading", { name: "Admin" });
  }

  async openAdminModule(): Promise<void> {
    await this.adminMenu.click();
  }

  async verifyAdminPageLoaded(): Promise<void> {
    await expect(this.adminHeading).toBeVisible();
  }
}