import { Page, Locator, expect } from "@playwright/test";

export class UserManagementPage {
  private page: Page;
  private addButton: Locator;
  private addUserHeading: Locator;
  private userRoleDropdown: Locator;
  private employeeNameTextbox: Locator;
  private statusDropdown: Locator;
  private userNameTextbox: Locator;
  private passwordTextbox: Locator;
  private confirmPasswordTextbox: Locator;
  private saveButton: Locator;
  private searchUsernameTextbox: Locator;
  private searchButton: Locator;
  private editUserHeading: Locator;
  private deleteConfirmationHeading: Locator;
  private confirmDeleteButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addButton = this.page.getByRole("button", { name: "Add" });
    this.addUserHeading = this.page.getByRole("heading", { name: "Add User" });
    this.userRoleDropdown = this.page
      .locator(".oxd-input-group")
      .filter({ hasText: "User Role" })
      .locator(".oxd-select-text");
    this.employeeNameTextbox = this.page.getByPlaceholder("Type for hints...");
    this.statusDropdown = this.page
      .locator(".oxd-input-group")
      .filter({ hasText: "Status" })
      .locator(".oxd-select-text");
    this.userNameTextbox = this.page
      .locator(".oxd-input-group")
      .filter({ hasText: "Username" })
      .locator("input");
    this.passwordTextbox = this.page
      .locator(".oxd-input-group")
      .filter({ hasText: /^Password$/ })
      .locator("input");
    this.confirmPasswordTextbox = this.page
      .locator(".oxd-input-group")
      .filter({ hasText: /^Confirm Password$/ })
      .locator("input");
    this.saveButton = this.page.getByRole("button", { name: "Save" });

    this.searchUsernameTextbox = this.page
      .locator(".oxd-table-filter")
      .locator(".oxd-input-group")
      .filter({ hasText: "Username" })
      .locator("input");

    this.searchButton = this.page.getByRole("button", { name: "Search" });
    this.editUserHeading = this.page.getByRole("heading", {
      name: "Edit User",
    });
    this.deleteConfirmationHeading = this.page.getByText("Are you Sure?");
    this.confirmDeleteButton = this.page.getByRole("button", {
      name: "Yes, Delete",
    });
  }

  private getUserRow(username: string): Locator {
    return this.page.locator('[role="row"]').filter({ hasText: username });
  }

  async verifyUserDetails(
    username: string,
    role: string,
    employeeName: string,
    status: string
  ): Promise<void> {
    const row = this.getUserRow(username);

    const cells = row.locator('[role="cell"]');

    await expect(cells.nth(1)).toHaveText(username);
    await expect(cells.nth(2)).toHaveText(role);
    await expect(cells.nth(3)).toHaveText(employeeName);
    await expect(cells.nth(4)).toHaveText(status);
  }

  async clickAddUserButton(): Promise<void> {
    await this.addButton.click();
  }

  async verifyAddUserPageLoaded(): Promise<void> {
    await expect(this.addUserHeading).toBeVisible();
  }

  async selectUserRole(role: string): Promise<void> {
    await this.userRoleDropdown.click();
    await this.page.getByRole("option", { name: role }).click();
  }

  async selectEmployee(employeeName: string): Promise<void> {
    await this.employeeNameTextbox.fill(employeeName);
    await this.page.getByRole("option", { name: employeeName }).first().click();
  }

  async verifyEmployeeSelected(employeeName: string): Promise<void> {
    await expect(this.employeeNameTextbox).toHaveValue(employeeName);
  }

  async selectStatus(status: string): Promise<void> {
    await this.statusDropdown.click();
    await this.page.getByRole("option", { name: status }).click();
  }

  async enterUsername(userName: string): Promise<void> {
    await this.userNameTextbox.fill(userName);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordTextbox.fill(password);
  }

  async enterConfirmPassword(password: string): Promise<void> {
    await this.confirmPasswordTextbox.fill(password);
  }

  async clickSaveButton(): Promise<void> {
    await Promise.all([
      this.page.waitForURL(/viewSystemUsers/, { timeout: 15000 }),
      this.saveButton.click(),
    ]);
  }

  async verifyUserManagementPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/viewSystemUsers/);
    await expect(this.page.locator(".oxd-table-filter")).toBeVisible();
  }

  async searchUser(username: string): Promise<void> {
    await this.searchUsernameTextbox.fill(username);

    await Promise.all([
      this.page.waitForLoadState("networkidle"),
      this.searchButton.click(),
    ]);
  }

  async verifyUserFound(username: string): Promise<void> {
    await expect(this.getUserRow(username)).toBeVisible();
  }

  async clickEditButton(username: string): Promise<void> {
    const row = this.getUserRow(username);

    await expect(row).toBeVisible();

    await row.getByRole("button").nth(1).click();
  }

  async verifyEditUserPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/saveSystemUser/);
    await expect(this.editUserHeading).toBeVisible();
  }

  async clickDeleteButton(username: string): Promise<void> {
    const row = this.getUserRow(username);

    await expect(row).toBeVisible();

    await row.getByRole("button").first().click();
  }

  async verifyDeleteDialog(): Promise<void> {
    await expect(this.deleteConfirmationHeading).toBeVisible();
  }

  async confirmDelete(): Promise<void> {
    await Promise.all([
      this.page.waitForLoadState("networkidle"),
      this.confirmDeleteButton.click(),
    ]);

    await expect(this.deleteConfirmationHeading).not.toBeVisible();
  }

  async verifyUserDeleted(username: string): Promise<void> {
    await expect(this.getUserRow(username)).toHaveCount(0);
  }
}
