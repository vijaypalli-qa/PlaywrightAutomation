const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');

class OrderConfirmationPage extends BasePage{

        constructor(page){
            super(page);
            this.page = page;
            this.termsAndConditions = page.locator("input[data-autom*='terms-and-conditions-geoSpecificTerms-checkbox']");
            this.placeOrderBtn = page.locator("button[data-autom*='continue-button-label']");
        }
    
        async clickTermsAndConditions(){
            await this.expectElementToBeVisible(this.termsAndConditions);
            await this.click(this.termsAndConditions);  
    }

    async clickPlaceOrder(){
        await this.expectElementToBeVisible(this.placeOrderBtn);
        await this.click(this.placeOrderBtn);
        return getPage(PageTypes.ORDER,this.page);
    }

}
module.exports=OrderConfirmationPage;