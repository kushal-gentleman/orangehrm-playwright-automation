import { Dashboard } from "src/page/Dashboard.page";
import { test, expect } from '../../hooks';

  test('Sidebar is visible and loaded correctly', async ({ page }) => {
    const dashboard = new Dashboard(page);

   await expect(dashboard.sideMenuBar('Dashboard')).toBeVisible();
    await expect(dashboard.menuItems.first()).toBeVisible();
  });

  test('@smoke Validate the Side Bar Menu and Headers', async ({ page }) => {
   const dashBoardPage = new Dashboard(page);
   await expect(dashBoardPage.sideMenuBar('Dashboard')).toBeVisible();
   const expectedSideBarMenu = [
     'Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info',
     'Performance', 'Dashboard', 'Directory', 'Maintenance',
     'Claim', 'Buzz'
   ];

   const actualMenu= await dashBoardPage.getAllMenuTexts();
   expect(actualMenu.length).toBe(expectedSideBarMenu.length);
   await dashBoardPage.verifySideMenuBar(expectedSideBarMenu);
});

  test('Sidebar active menu and icons', async ({ page }) => {
    const dashboard = new Dashboard(page);
    await expect(dashboard.sideMenuBar('Dashboard')).toBeVisible();
    await dashboard.verifyActiveMenuBar('Dashboard');
    await expect(dashboard.menuItems).toHaveCount(12);
  });