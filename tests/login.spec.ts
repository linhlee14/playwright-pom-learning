import { test, expect } from '@playwright/test';
import LoginPage from '../POM/LoginPage/login.page';
import DashboardPage from '../POM/DashboardPage/DashBoard.page';
import { invalidLoginCases, requiredFieldCases } from '../test-data/login.data';



test('has title', async ({ page }) => {
  await page.goto(LoginPage.loginURL);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/OrangeHRM/);
});

test('Login and check dashboard header', async ({ page }) => {
  await page.goto(LoginPage.loginURL);
  await page.waitForSelector(LoginPage.selectors.loginContainer);

  const extractName = await LoginPage.getUserName(page);
  const extractPassword = await LoginPage.getUserPassword(page);

  await LoginPage.login(page, String(extractName), String(extractPassword));
  // Expects page to have a heading with the name of Installation.

  const dashboardHeader = await DashboardPage.getDashboardHeader(page);

  await expect(dashboardHeader).toBe('Dashboard');
});

for (const c of invalidLoginCases) {
  test(`Login fails: ${c.title}`, async ({ page }) => {
    await page.goto(LoginPage.loginURL);
    await LoginPage.login(page, c.username, c.password);
    await expect(LoginPage.getErrorMessage(page)).toHaveText(c.expected);
  });
}

for (const c of requiredFieldCases) {
  test(`Required validation: ${c.title}`, async ({ page }) => {
    await page.goto(LoginPage.loginURL);
    await LoginPage.login(page, c.username, c.password);

    const usernameMsg = LoginPage.getUsernameRequired(page);
    const passwordMsg = LoginPage.getPasswordRequired(page);

    // Check expected messages first so validation has rendered before asserting absence
    if (c.usernameMsg) await expect(usernameMsg).toHaveText(c.usernameMsg);
    if (c.passwordMsg) await expect(passwordMsg).toHaveText(c.passwordMsg);

    if (!c.usernameMsg) await expect(usernameMsg).toHaveCount(0);
    if (!c.passwordMsg) await expect(passwordMsg).toHaveCount(0);
  });
}