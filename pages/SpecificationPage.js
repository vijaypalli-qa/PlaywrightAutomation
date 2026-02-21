const { expect } = require("@playwright/test");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');
const BasePage = require("./BasePage.js");
class SpecificationPage extends BasePage{

    constructor(page){
        super(page);
        this.page = page;
        this.iphonepromax = page.locator("input[data-autom*='dimensionScreensize6_3inch']");
        this.titaniumcolour = page.locator("input[data-autom*='dimensionColordeserttitanium']");
        this.storage = page.locator("input[data-autom*='dimensionCapacity128gb']");
        this.notrade = page.locator("input[data-autom='choose-noTradeIn']");
        this.applecare = page.locator("input[data-autom='noapplecare']");;
        this.addtocart = page.getByRole('button', { name: 'Ajouter au Panier' });
    }


    async clickIphoneProMax(){
       await this.page.waitForLoadState('networkidle');
       await this.expectElementToBeVisible(this.iphonepromax);
       await this.click(this.iphonepromax,"Clicking on iphone pro on step 1 page")
}

   async selectColor(){
    await this.expectElementToBeVisible(this.titaniumcolour);
    await this.click(this.titaniumcolour,"Clicking on iphone pro Color")

   }

   async selectStorage(){
    await this.page.evaluate(() => {
        window.scrollBy(0, 500); // Scrolls down by 500 pixels
      });
      await this.click(this.storage,"Storage Selected");

   }

   async selectTrade(){
    await this.expectElementToBeEnabled(this.notrade);
    await this.click(this.notrade);
   }

   async selectAppleCare(){
    await this.expectElementToBeVisible(this.applecare);
    await this.expectElementToBeEnabled(this.applecare);
    await this.click(this.applecare);
   }

   async waitForaddtocartButtonToBeClickable() {
    await expect(this.addtocart).toBeVisible();
   }
   async clickAddToCart(){
    await this.addtocart.waitFor();
    await this.addtocart.click({force:true});
    return getPage(PageTypes.PROCEED, this.page);
   }
   
   async selectDefaultConfiguration(){
    await this.clickIphoneProMax();
    await this.selectColor();
    await this.selectStorage();
    await this.selectTrade();
    await this.page.waitForTimeout(5000);
    await this.selectAppleCare();
    await this.waitForaddtocartButtonToBeClickable();
    const proceedPage = await this.clickAddToCart();
    return proceedPage;
   }
}
module.exports=SpecificationPage;