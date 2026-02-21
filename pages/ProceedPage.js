const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const  {getPage}  = require('../utils/PageFactory.js');
const  {PageTypes} = require('../utils/PageTypes.js');

class ProceedPage extends BasePage{

        constructor(page){
            super(page);
            this.page = page;
            this.proceedButton = page.getByRole('button', { name: 'Consulter votre Panier' });
        }
    
    
        async clickProceedButton(){
           await this.expectElementToBeVisible(this.proceedButton);
           await this.click(this.proceedButton);
           return getPage(PageTypes.CHECKOUT,this.page);
    }
}
module.exports=ProceedPage;