import { Page } from '@playwright/test';

class LoginPage {
    selectors = {
        loginContainer: '//div[@class="orangehrm-login-error"]',
        userNameText: '//div[@class="orangehrm-login-error"]//p[contains(., "Username")]',
        userPasswordText: '//div[@class="orangehrm-login-error"]//p[contains(., "Password")]',
        dashboardHeader: `//div[@class="oxd-topbar-header-title"]//h6`,
        usernameInput: '//input[@name="username"]',
        passwordInput: '//input[@name="password"]',
        submitButton: '//button[@type="submit"]',
        errorMessage: '//div[contains(@class, "oxd-alert-content--error")]//p',
        usernameRequired: '//input[@name="username"]/ancestor::div[contains(@class, "oxd-input-field-bottom-space")]//span[contains(@class, "oxd-input-field-error-message")]',
        passwordRequired: '//input[@name="password"]/ancestor::div[contains(@class, "oxd-input-field-bottom-space")]//span[contains(@class, "oxd-input-field-error-message")]',

    }
    loginURL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
    dashboardURL = 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index';

    async getUserName(page: Page) {
        const userName = await page.locator(this.selectors.userNameText).textContent();
        const extractName = userName?.replace(/^\s*Username\s*:\s*/, '').trim();
        return extractName;

    }
    async getUserPassword(page: Page) {
        const userPassword = await page.locator(this.selectors.userPasswordText).textContent();
        const extractPassword = userPassword?.replace(/^\s*Password\s*:\s*/, '').trim();
        return extractPassword;
    }
    async login(page: Page, username: string, password: string) {
        await page.goto(this.loginURL);
        await page.locator(this.selectors.usernameInput).fill(username);
        await page.locator(this.selectors.passwordInput).fill(password);
        await page.locator(this.selectors.submitButton).click();
    }
     getErrorMessage(page: Page) {
        return page.locator(this.selectors.errorMessage);
    }
     getUsernameRequired(page: Page) {
        return page.locator(this.selectors.usernameRequired);
    }
     getPasswordRequired(page: Page) {
        return page.locator(this.selectors.passwordRequired);
    }
}


export default new LoginPage;