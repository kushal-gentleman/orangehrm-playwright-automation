import { test, expect } from '../../hooks';
import { Dashboard } from '../../page/Dashboard.page';

test('@smoke Verify Successful Login & Dashboard Validation (Smoke)', async ({page}) => {

  const dashboardPage= new Dashboard(page);
  await expect(dashboardPage.sideMenuBar('Dashboard')).toBeVisible();
  dashboardPage.verifyHeader('Dashboard');
  expect(page).toHaveURL(/dashboard/);

})


test('@smoke Validate the Side Bar Menu and Headers', async ({ page }) => {
   const dashBoardPage = new Dashboard(page);
   await expect(dashBoardPage.sideMenuBar('Dashboard')).toBeVisible();
   const expectedSideBarMenu = [
     'Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info',
     'Performance', 'Dashboard', 'Directory', 'Maintenance',
     'Claim', 'Buzz'
   ];
   await dashBoardPage.verifySideMenuBar(expectedSideBarMenu);

   const expectedHeader = [
     'Time at Work', 'My Actions', 'Quick Launch',
     'Buzz Latest Posts', 'Employees on Leave Today',
     'Employee Distribution by Sub Unit',
     'Employee Distribution by Location'
   ];
   await dashBoardPage.verifydashboardHeaders(expectedHeader);
});


