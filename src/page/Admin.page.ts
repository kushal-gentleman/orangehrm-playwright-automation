
import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.page";

export class AdminPage extends BasePage{
  readonly usernameInput: Locator;
  readonly userRoleDropdown: Locator;
  readonly employeeNameInput: Locator;
  readonly statusDropdown: Locator;
  readonly searchBtn: Locator;
  readonly resetBtn: Locator;
  readonly tableRows: Locator;
  readonly noRecordsMsg: Locator;
  readonly selectionOption: Locator;

constructor(page: Page){
super(page);
this.usernameInput=page.locator("//label[text()='Username']/parent::div/following-sibling::div/input");
this.userRoleDropdown=page.locator("//label[text()='User Role']/parent::div/following-sibling::div");
this.employeeNameInput=page.getByPlaceholder("Type for hints...");
this.statusDropdown=page.locator("//label[text()='Status']/parent::div/following-sibling::div");
this.searchBtn=page.locator("button[type='submit']");
this.resetBtn=page.getByText(' Reset ');
this.tableRows=page.locator("div[role='table']");
this.noRecordsMsg=page.getByText('No Records Found');
this.selectionOption=page.locator("div[role='listbox']>div");
}

async username(username: string){
    return this.usernameInput.fill(username);
}

async selectOption(role: string) {
  await this.userRoleDropdown.click();
  const options = await this.selectionOption.allTextContents();
  for (let i = 0; i < options.length; i++) {
    if (options[i].trim() === role) {
      await this.selectionOption.nth(i).click();
      break;    
    }
  }
}

async employeeName(employee_name: string){
     return this.employeeNameInput.fill(employee_name);
}

 async search(filters: {
    username?: string;
    userRole?: string;
    employeeName?: string;
    status?: string;
  }) { if (filters.username) {
      await this.usernameInput.fill(filters.username);
    }

    if (filters.userRole) {
      await this.userRoleDropdown.click();
      await this.page.click(`text=${filters.userRole}`);
    }

    if (filters.employeeName) {
      await this.employeeNameInput.fill(filters.employeeName);
      await this.page.click("[role='option']");
    }

    if (filters.status) {
      await this.statusDropdown.click();
      await this.page.click(`text=${filters.status}`);
    }

    await this.searchBtn.click();
  }
  
 async verifySearchResult(expectedResult: 'FOUND' | 'NOT_FOUND') {
  
  }

}