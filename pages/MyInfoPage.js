class MyInfoPage {
    constructor(page) {
        this.page = page;
        this.myInfoMenu = 'text=My Info';
        this.contactDetailsTab = 'text=Contact Details';
        
        // using xpath for finding input boxs
        this.street1 = 'xpath=//label[text()="Street 1"]/../../div/input';
        this.street2 = 'xpath=//label[text()="Street 2"]/../../div/input';
        this.city = 'xpath=//label[text()="City"]/../../div/input';
        this.state = 'xpath=//label[text()="State/Province"]/../../div/input';
        this.zip = 'xpath=//label[text()="Zip/Postal Code"]/../../div/input';
        
        this.countryDropdown = '.oxd-select-text';
        
        this.homePhone = 'xpath=//label[text()="Home"]/../../div/input';
        this.mobilePhone = 'xpath=//label[text()="Mobile"]/../../div/input';
        this.workPhone = 'xpath=//label[text()="Work"]/../../div/input';

        this.workEmail = 'xpath=//label[text()="Work Email"]/../../div/input';
        this.otherEmail = 'xpath=//label[text()="Other Email"]/../../div/input';

        this.saveButton = 'button[type="submit"]';
        this.successToast = '.oxd-toast-content';
    }

    async goToContactDetails() {
        await this.page.click(this.myInfoMenu); 
        // confurm all the inputs are visible
        await this.page.waitForSelector('text=Contact Details', { state: 'visible' });
        await this.page.click(this.contactDetailsTab); 
        // Loading and Weating
        await this.page.waitForLoadState('networkidle');
    }

    async fillContactDetails(data) {
        // wait for see the first input
        await this.page.waitForSelector(this.street1, { state: 'visible' });

        
        await this.page.locator(this.street1).fill(data.street1); 
        await this.page.locator(this.street2).fill(data.street2); 
        await this.page.locator(this.city).fill(data.city); 
        await this.page.locator(this.state).fill(data.state);
        await this.page.locator(this.zip).fill(data.zip); 

        // Country Dropdown 
        if (data.country) {
            await this.page.click(this.countryDropdown); 
            await this.page.locator('role=option', { hasText: data.country }).click();
        }

        // Telephone
        await this.page.locator(this.homePhone).fill(data.homePhone); 
        await this.page.locator(this.mobilePhone).fill(data.mobilePhone); 
        await this.page.locator(this.workPhone).fill(data.workPhone); 

        // Email
        await this.page.locator(this.workEmail).fill(data.workEmail); 
        await this.page.locator(this.otherEmail).fill(data.otherEmail); 
    }

    async saveAndVerify() {
        // save button (first button)
        await this.page.locator(this.saveButton).first().click(); 
        
        const successAlert = this.page.locator(this.successToast); 
        await successAlert.waitFor({ state: 'visible', timeout: 15000 });

        console.log("Success message visible! Waiting for 3 seconds...");
        await this.page.waitForTimeout(3000);
    }
}

module.exports = { MyInfoPage };