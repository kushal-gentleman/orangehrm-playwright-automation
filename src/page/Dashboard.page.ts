import { expect, Locator, Page } from "@playwright/test"
import { BasePage } from "./BasePage.page"

export class Dashboard extends BasePage{
readonly menuItems: Locator;
readonly dashboardHeader: Locator;
readonly topBarHeader: Locator;
readonly activeMenuBar: Locator;

constructor(page: Page){
    super(page)
    this.menuItems=page.locator("//span[contains(@class,'oxd-main-menu-item--name')]");
    this.dashboardHeader=page.locator("[class='orangehrm-dashboard-widget-header']");
    this.topBarHeader=page.locator("[class='oxd-topbar-header-breadcrumb']");
    this.activeMenuBar=page.locator("//a[@class='oxd-main-menu-item active']");
}

 sideMenuBar(menuItems: string){
   return this.menuItems
    .filter({hasText: menuItems})
}

  async getAllMenuTexts(): Promise<string[]> {
    return (await this.menuItems.allTextContents()).map(t => t.trim());
  }

async verifydashboardHeaders(expectedMessage: string[]){
    const header= this.dashboardHeader;
   const actualHeader =(await header.allTextContents())
    .map(m => m.trim());

    for(const header of expectedMessage){
        expect(actualHeader).toEqual(expectedMessage);

    }
}

 async verifyHeader(expectedMessage: string){
    await expect(this.topBarHeader).toContainText(expectedMessage);
  }

  async verifyActiveMenuBar(expectedMessage: string){
    await expect(this.activeMenuBar).toHaveText(expectedMessage);
  }

async verifySideMenuBar(expectedMessage: string[]){
    const menu= this.menuItems;
   const actualMenu= (await menu.allTextContents())
    .map(m => m.trim());

    for(const menu of expectedMessage){
        expect(actualMenu).toEqual(expectedMessage);
    }
}
}