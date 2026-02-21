const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');

class HomePage extends BasePage{

    constructor(page){
        super(page);
        this.page = page;
        this.basePage= new BasePage(page);
        this.iphoneIcon = page.locator("a[href*='buy-iphone/iphone-16-pro']");
    }

    async launch(url){
        await this.navigate(url);
        await this.page.setViewportSize({ width: 1280, height: 768 });
}

    async clickIphoneIcon(){
        await this.expectElementToBeVisible(this.iphoneIcon);
        await this.click(this.iphoneIcon)
        return getPage(PageTypes.SPECIFICATION,this.page);
}
}
module.exports=HomePage;