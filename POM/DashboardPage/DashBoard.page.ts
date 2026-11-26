import { Page } from '@playwright/test';

class DashboardPage {
    selectors = {
        dashboardHeader: `//div[@class="oxd-topbar-header-title"]//h6`,
    }
    async getDashboardHeader(page: Page) {
        return await page.locator(this.selectors.dashboardHeader).textContent();
    }
}


export default new DashboardPage;