class PimPage {
    constructor(page) {
        this.page = page;
        this.pimMenu = 'a[href*="viewPimModule"]';
        this.addButton = 'button:has-text("Add")';
        this.firstName = 'input[name="firstName"]';
        this.middleName = 'input[name="middleName"]';
        this.lastName = 'input[name="lastName"]';
        
        // Employee ID Selector 
        this.employeeId = 'xpath=//label[text()="Employee Id"]/../../div/input';
        
        this.createLoginToggle = '.oxd-switch-input';
        
        // Username, Password and Confirm Password 
        this.usernameInput = 'xpath=//label[text()="Username"]/../../div/input';
        this.passwordInput = 'xpath=//label[text()="Password"]/../../div/input';
        this.confirmPasswordInput = 'xpath=//label[text()="Confirm Password"]/../../div/input';
        
        this.saveButton = 'button[type="submit"]';
        this.successToast = '.oxd-toast-content';
    }

    async goToPIM() {
        await this.page.click(this.pimMenu);
    }

    async clickAddEmployee() {
        await this.page.click(this.addButton);
    }

    async fillEmployeeDetails(first, middle, last, empId) {
        await this.page.fill(this.firstName, first);
        await this.page.fill(this.middleName, middle);
        await this.page.fill(this.lastName, last);
        
        // Default ID ক্লিন করে নিজের ID বসানো
        await this.page.locator(this.employeeId).click({clickCount: 3});
        await this.page.keyboard.press('Backspace');
        await this.page.locator(this.employeeId).fill(empId);
    }

    async enableLoginDetails() {
        await this.page.click(this.createLoginToggle);
        // waiting for the username, after click loggle switch
        await this.page.waitForSelector(this.usernameInput, { state: 'visible' });
    }

    async fillLoginDetails(username, password) {
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.confirmPasswordInput).fill(password);
    }

    async clickSave() {
        // Click the save button
        await this.page.locator(this.saveButton).first().click();
        // take some time for vigible dat
        await this.page.waitForTimeout(2000); 
    }

    async verifySuccess() {
        try {
            await this.page.waitForSelector(this.successToast, { state: 'visible', timeout: 10000 });
            return await this.page.isVisible(this.successToast);
        } catch (e) {
            return false;
        }
    }
}

module.exports = { PimPage };