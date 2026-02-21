const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');

class DeliveryPage extends BasePage{

        constructor(page){
            super(page);
            this.page = page;
            this.continueToShippingAddressBtn = page.locator("button[data-autom*='fulfillment-continue-button']");
            this.pinCode = page.locator("input[data-autom*='checkout-zipcode-input']"); 
            this.apply = page.locator("button[data-autom*='checkout-zipcode-apply']");
        }
    
        async clickContinueToShippingAddress(){
            await this.expectElementToBeVisible(this.continueToShippingAddressBtn);
            await this.expectElementToBeEnabled(this.continueToShippingAddressBtn);
            await this.click(this.continueToShippingAddressBtn);
            return getPage(PageTypes.ADDRESS,this.page);
        }
        async setPinCode(pinCodeNum){
            await this.type(this.pinCode,pinCodeNum);
         }
         async clickApply(){
            await this.expectElementToBeVisible(this.apply);
            await this.click(this.apply);
        }
        async enterPinCodeAndApply(pinCodeNum){
            await this.setPinCode(pinCodeNum);
            await this.clickApply();   
        }
}
module.exports=DeliveryPage;