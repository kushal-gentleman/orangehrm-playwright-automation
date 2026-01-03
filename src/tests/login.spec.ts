import { LoginFlow } from '@flows/login.flow';
import { test, expect } from '../hooks';
import { getPassword, getUsername } from '@utils/envHelper';
import { LoginPage } from 'src/page/Login.page';
import { generateRandomString } from '@utils/randomUtil';
// import { LoginFlow } from '../flows/login.flow';

test.describe('Login Scenario',() =>{
    
test('@smoke Valid user can login', async ({ page }) => {
  const loginFlow = new LoginFlow(page);
  const loginPage= new LoginPage(page);
  await loginFlow.loginAsValidUser(getUsername(), getPassword());
  // Assertions on dashboard
  await expect(page).toHaveURL(/dashboard/);
  await loginPage.verifyDashboardHeader('Dashboard');
});

test('@regression Invalid login shows error', async ({ page  }) => {
    const loginFlow = new LoginFlow(page);
    const loginPage= new LoginPage(page);
    const username= await generateRandomString(8);
    await loginFlow.loginWithInvalidUser(username, username+'fh');
    await loginPage.verifyErrorMessage('Invalid credentials');
});

test('@regression Valid username and invalid password', async ({ page  }) => {
    const loginFlow = new LoginFlow(page);
    const loginPage= new LoginPage(page);
    const username= await generateRandomString(8);
    await loginFlow.loginWithValidUserInvalidPassword(getUsername(), username+'fh');
    await loginPage.verifyErrorMessage('Invalid credentials');
});

test('@regression Invalid username and Valid password', async ({ page  }) => {
    const loginFlow = new LoginFlow(page);
    const loginPage= new LoginPage(page);
    const username= await generateRandomString(8);
    await loginFlow.loginWithInvalidUserValidPassword(username, getPassword());
    await loginPage.verifyErrorMessage('Invalid credentials');
});

test('@regression Empty Username and Password', async ({ page  }) => {
    const loginFlow = new LoginFlow(page);
    const loginPage= new LoginPage(page);
    const username= await generateRandomString(8);
    await loginFlow.loginWithEmptyUsernamePassword('', '');
    const expectedMessageP = await loginPage.verifyRequiredText('password');
    expect(expectedMessageP).toHaveText('Required');
    const expectedMessageU = await loginPage.verifyRequiredText('username');
    expect(expectedMessageU).toHaveText('Required');
});
});