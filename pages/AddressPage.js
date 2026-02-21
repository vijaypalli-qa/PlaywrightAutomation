const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');

class AddressPage extends BasePage{

        constructor(page){
            super(page)
            this.page = page;
            this.firstName = page.locator("input[data-autom*='form-field-firstName']");
            this.lastName = page.locator("input[data-autom*='form-field-lastName']");
            this.streetAddress = page.locator("input[data-autom='form-field-street']");
            this.pinCode = page.locator("input[data-autom*='form-field-postalCode']");
            this.emailAddress = page.locator("input[id='checkout.shipping.addressContactEmail.address.emailAddress']");
            this.phoneNumber = page.locator("input[data-autom*='form-field-mobilePhone']");
            this.city = page.locator("input[data-autom*='form-field-city']");
            this.continueToPayment = page.locator("button[data-autom*='shipping-continue-button']");
            //this.title = page.locator("select[data-autom*='form-field-title']");
            this.title = page.locator("//*[@id='checkout.shipping.addressSelector.newAddress.address.title']");
            this.useExistingAddress =page.locator("button[data-autom*='use-Existing-address']"); 
    }
    
    
        async clickContinueToPaymentButton(){
            await this.expectElementToBeVisible(this.continueToPayment);
            await this.click(this.continueToPayment);
    }
        async clickUseExistingAddress(){
            if (await this.useExistingAddress.isVisible()) {
                await this.click(this.useExistingAddress)
              }
              return getPage(PageTypes.PAYMENT,this.page);
}
        async setFirstName(fname){
            await this.expectElementToBeVisible(this.firstName);
            await this.type(this.firstName,fname);  
    }
        async setCity(cityName){
            await this.expectElementToBeVisible(this.city);
            await this.type(this.city,cityName);  
    }

        async selectTitle(title){
            await this.selectByValue(this.title, title,10000);
        } 
        async setLastName(lname){            
            await this.expectElementToBeVisible(this.lastName);
            await this.type(this.lastName,lname);
    }   
        async setStreet(street){
            await this.expectElementToBeVisible(this.streetAddress);
            await this.type(this.streetAddress,street);
    }   
        async setPinCode(pin){
            await this.expectElementToBeVisible(this.pinCode);
            await this.type(this.pinCode,pin);
    }
        async setEmail(email){
            await this.expectElementToBeVisible(this.emailAddress);
            await this.type(this.emailAddress,email);
    }
        async setPhoneNumber(phone){
            await this.expectElementToBeVisible(this.phoneNumber);
            await this.type(this.phoneNumber,phone);
    }
        async fillAddress(titleName,fname,lname,street,pin,city,email,phone){
            //await this.page.waitForLoadState('networkidle')
            await this.selectTitle(titleName);
            await this.setFirstName(fname);
            await this.setLastName(lname);
            await this.setStreet(street);
            await this.setPinCode(pin);
            await this.setCity(city)
            await this.setEmail(email);
            await this.setPhoneNumber(phone);
            await this.clickContinueToPaymentButton();
    }
}
module.exports=AddressPage;