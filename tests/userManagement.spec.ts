import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { AdminPage } from "../pages/AdminPage";
import { UserManagementPage } from "../pages/UserManagementPage";
import { EMPLOYEE, LOGIN, UPDATED_EMPLOYEE } from "../test-data/constants";

let loginPage: LoginPage;
let dashboardPage: DashboardPage;
let adminPage: AdminPage;
let userManagementPage: UserManagementPage;
let username: string;

test.describe.serial("User Management E2E Flow", () => {
  test.beforeAll(() => {
    username = `qa_${Date.now()}`;
  });

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    adminPage = new AdminPage(page);
    userManagementPage = new UserManagementPage(page);

    await loginPage.navigate();
    await loginPage.login(LOGIN.username, LOGIN.password);
    await dashboardPage.verifyDashboardLoaded();

    await adminPage.openAdminModule();
    await adminPage.verifyAdminPageLoaded();
  });

  test("Add New User", async () => {
    await userManagementPage.clickAddUserButton();
    await userManagementPage.verifyAddUserPageLoaded();

    await userManagementPage.selectUserRole(EMPLOYEE.role);
    await userManagementPage.selectEmployee(EMPLOYEE.name);
    await userManagementPage.verifyEmployeeSelected(EMPLOYEE.name);
    await userManagementPage.selectStatus(EMPLOYEE.status);
    await userManagementPage.enterUsername(username);
    await userManagementPage.enterPassword(EMPLOYEE.password);
    await userManagementPage.enterConfirmPassword(EMPLOYEE.password);
    await userManagementPage.clickSaveButton();

    await userManagementPage.verifyUserManagementPageLoaded();
  });

  test("Search Newly Created User", async () => {
    await userManagementPage.searchUser(username);
    await userManagementPage.verifyUserFound(username);
  });

  test("Edit User", async () => {
    await userManagementPage.searchUser(username);

    await userManagementPage.clickEditButton(username);
    await userManagementPage.verifyEditUserPageLoaded();

    await userManagementPage.selectStatus(UPDATED_EMPLOYEE.status);
    await userManagementPage.clickSaveButton();
    await userManagementPage.verifyUserManagementPageLoaded();
  });

  test("Validate Updated User", async () => {
    await userManagementPage.searchUser(username);
    await userManagementPage.verifyUserDetails(
      username,
      EMPLOYEE.role,
      EMPLOYEE.name,
      UPDATED_EMPLOYEE.status
    );
  });

  test("Delete User", async () => {
    await userManagementPage.searchUser(username);

    await userManagementPage.clickDeleteButton(username);
    await userManagementPage.verifyDeleteDialog();

    await userManagementPage.confirmDelete();

    await userManagementPage.searchUser(username);
    await userManagementPage.verifyUserDeleted(username);
  });
});
