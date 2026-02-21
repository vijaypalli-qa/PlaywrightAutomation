const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');

class PaymentPage extends BasePage{

        constructor(page){
            super(page);
            this.page = page;
            this.creditDebitCardBtn = page.locator("input[data-autom*='checkout-billingOptions-CREDIT']");
            this.cardNumber = page.locator("input[data-autom*='card-number-input']");
            this.expDateYear = page.locator("input[data-autom*='expiration-input']");
            this.cvv = page.locator("input[data-autom*='security-code-input']");
            this.placeOrder = page.locator("button[data-autom*='continue-button-label']");
        }   
    
        async selectCreditDebitCard(){
            await this.expectElementToBeVisible(this.creditDebitCardBtn);
            await this.click(this.creditDebitCardBtn)
            await this.page.waitForTimeout(10000);
    }
        async clickPlaceOrder(){
            await this.expectElementToBeVisible(this.placeOrder);
            await this.click(this.placeOrder);
            return getPage(PageTypes.ORDER_CONFIRMATION,this.page);
 }
        async setCardNumber(cc){
            await this.expectElementToBeVisible(this.cardNumber);
            await this.type(this.cardNumber,cc) 
    }
        async setExpDateYear(expdate){
            await this.expectElementToBeVisible(this.expDateYear);
            await this.type(this.expDateYear,expdate);
    }   
        async setCVV(CVV){
            await this.expectElementToBeVisible(this.cvv);
            await this.type(this.cvv,CVV);
    }

        async fillPaymentDetails(cc,expdate,cvv){
            await this.setCardNumber(cc);
            await this.setExpDateYear(expdate);
            await this.setCVV(cvv);
        }
}
module.exports=PaymentPage;