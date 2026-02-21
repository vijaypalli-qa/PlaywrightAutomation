const path = require('path');
const testData = require(path.resolve(__dirname, "../testdata/testData.json"));
const { test, expect } = require('../base/basetest.js');
const logger = require('../utils/logger');
const HomePage = require(path.resolve(__dirname, "../pages/HomePage.js"));
test('iPhone Order Placement E2E', async ({page}) => {
  try{
  const homepage = new HomePage(page);
  logger.info('🚀 Starting iPhone Order Placement E2E test');
  homepage.launch(testData.url);
  logger.info('🏠 Navigated to home page');
  const specPage = await homepage.clickIphoneIcon();
  logger.info('📱 Selected iPhone 16 Model');
  const proceedpage = await specPage.selectDefaultConfiguration();
  logger.info('📱 Selected iPhone configuration');
  const checkoutpage = await proceedpage.clickProceedButton();
  const signinPage = await checkoutpage.clickCheckoutButton();
  const deliveryPage = await signinPage.clickSignInPageAsGuest();
  await deliveryPage.enterPinCodeAndApply('75001');
  const addressPage = await deliveryPage.clickContinueToShippingAddress();
  const a = testData.address;
  await addressPage.fillAddress(a.title,a.firstName,a.lastName,a.street,a.zip,a.city,testData.email,a.phone);
  logger.info('🏡 Filled shipping address');
  await page.waitForTimeout(5000);
  const paymentPage = await addressPage.clickUseExistingAddress();
  await paymentPage.selectCreditDebitCard();
  await paymentPage.fillPaymentDetails(testData.cardNumber,testData.expiryDate,testData.cvv);  
  const orderConfPage =  await paymentPage.clickPlaceOrder();
  await orderConfPage.clickTermsAndConditions();
  const orderPage  = await orderConfPage.clickPlaceOrder();
  await orderPage.assertOrderNumberDisplayed();
  }
  catch(error){
    logger.error(`❌ Test failed: ${error.message}`);
      throw error;
  }
});
