import { Dashboard } from "src/page/Dashboard.page";
import { test, expect } from '../../hooks';
  
test.describe('Dashboard Navigation test case', () =>{
  test('Sidebar menu navigation works for all menus', async ({ page }) => {
    const dashboard = new Dashboard(page);
    await expect(dashboard.sideMenuBar('Dashboard')).toBeVisible();
    const menuNavigation = [
      { name: 'Admin', url: /admin/ },
      { name: 'PIM', url: /pim/ },
      { name: 'Leave', url: /leave/ },
      { name: 'Time', url: /time/ },
      { name: 'Recruitment', url: /recruitment/ },
      { name: 'My Info', url: /viewPersonalDetails/ },
      { name: 'Performance', url: /performance/ },
      { name: 'Directory', url: /directory/ },
      { name: 'Buzz', url: /buzz/ }
    ];

    for (const menu of menuNavigation) {
      await dashboard.sideMenuBar(menu.name).click();
      await page.waitForTimeout(500);
      await expect(page).toHaveURL(menu.url);
    }
  });

   test('Navigation stability on refresh and back-forward', async ({ page }) => {
    const dashboard = new Dashboard(page);
    await expect(dashboard.sideMenuBar('Dashboard')).toBeVisible();
    await page.reload();
    await expect(page).toHaveURL(/dashboard/);

    await dashboard.sideMenuBar('Admin').click();
    await expect(page).toHaveURL(/admin/);

    await page.goBack();
    await expect(page).toHaveURL(/dashboard/);

    await page.goForward();
    await expect(page).toHaveURL(/admin/);
  });

});