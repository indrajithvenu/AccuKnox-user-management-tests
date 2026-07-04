import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { LOGIN } from "../test-data/constants";

let loginPage: LoginPage;
let dashboardPage: DashboardPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  dashboardPage = new DashboardPage(page);
});

test("User should login with valid credentials", async () => {
  await loginPage.navigate();
  await loginPage.login(LOGIN.username, LOGIN.password);

  await dashboardPage.verifyDashboardLoaded();
});
