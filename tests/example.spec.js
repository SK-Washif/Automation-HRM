import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/pimPage';
import { MyInfoPage } from '../pages/MyInfoPage'; 
import { loginData, employeeData } from '../utils/testData';

test('OrangeHRM Full Workflow: Create User and Update Contact Info', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const pimPage = new PimPage(page);
    const myInfoPage = new MyInfoPage(page);

    // Admin login and create new user
    await loginPage.gotoLoginPage();
    await loginPage.login(loginData.username, loginData.password);

    await pimPage.goToPIM(); 
    await pimPage.clickAddEmployee(); 
    await pimPage.fillEmployeeDetails(
        employeeData.firstName,
        employeeData.middleName,
        employeeData.lastName,
        employeeData.employeeId
    ); 
    await pimPage.enableLoginDetails(); 
    await pimPage.fillLoginDetails(employeeData.username, employeeData.password); 
    await pimPage.clickSave(); 

    // Log OUt  
    await loginPage.logout();

    // New User(created) LogIn
    await loginPage.login(employeeData.username, employeeData.password);

    // My Info --> Update Contact Details
    await myInfoPage.goToContactDetails();
    await myInfoPage.fillContactDetails(employeeData); 
    await myInfoPage.saveAndVerify(); 

    // Take time for see success result
    // await page.waitForTimeout(2000);
    console.log("Automation Completed Successfully!");
});