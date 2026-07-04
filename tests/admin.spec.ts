import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { AdminPage } from "../pages/AdminPage";
import { LOGIN } from "../test-data/constants";

let loginPage: LoginPage;
let dashboardPage: DashboardPage;
let adminPage: AdminPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  dashboardPage = new DashboardPage(page);
  adminPage = new AdminPage(page);
});

test("User should navigate to Admin module", async () => {
  await loginPage.navigate();
  await loginPage.login(LOGIN.username, LOGIN.password);

  await dashboardPage.verifyDashboardLoaded();
  await adminPage.openAdminModule();
  await adminPage.verifyAdminPageLoaded();
});
