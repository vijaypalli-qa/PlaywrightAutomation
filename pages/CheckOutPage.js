const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');

class CheckOutPage extends BasePage{

        constructor(page){
            super(page)
            this.page = page;
            this.checkoutButton = page.locator("button[id*='shoppingCart.actions.navCheckoutOtherPayments']");
        }

        async clickCheckoutButton(){
            await this.expectElementToBeVisible(this.checkoutButton); 
            await this.click(this.checkoutButton);
            return getPage(PageTypes.SIGN_IN,this.page);
    }

}
module.exports=CheckOutPage;