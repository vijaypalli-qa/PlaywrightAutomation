const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');

class OrderPage extends BasePage{

        constructor(page){
            super(page)
            this.page = page;
            this.orderNumber = page.locator("a[data-autom*='order-number']");
            const orderNumberMatch = '/^W\d{11}$/';
        }
    
    
        async assertOrderNumberDisplayed(){
           await expect(this.orderNumber).toBeVisible();
           await this.expectElementToBeVisible(this.orderNumber);
           //const orderNumberText = await this.orderNumber.allTextContents();
           const orderNumberText = await this.getText(this.orderNumber);
           const orderNumber = orderNumberText[0].match(/W\d{11}/)?.[0];
           expect(orderNumberText).not.toBeNull();
           expect(orderNumber).toMatch(/^W\d{11}$/);

    }
}
module.exports=OrderPage;