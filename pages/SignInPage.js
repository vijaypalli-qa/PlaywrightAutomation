const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');

class SignInPage extends BasePage{

        constructor(page){
            super(page);
            this.page = page;
            this.signInAsGuest = page.locator("button[data-autom='guest-checkout-btn']");
        }
    
    
        async clickSignInPageAsGuest(){
            //await this.page.waitForLoadState('networkidle');
            await expect(this.signInAsGuest).toBeVisible();
            await this.signInAsGuest.click({force:true});  
            return getPage(PageTypes.DELIVERY,this.page); 
    }
}
module.exports=SignInPage;