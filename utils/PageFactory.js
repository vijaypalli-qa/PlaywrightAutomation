const path = require('path');
const HomePage = require(path.resolve(__dirname, "../pages/HomePage.js"));
const ProceedPage = require(path.resolve(__dirname, "../pages/ProceedPage.js"));
const CheckoutPage = require(path.resolve(__dirname, "../pages/CheckoutPage.js"));
const AddressPage = require(path.resolve(__dirname, "../pages/AddressPage.js"));
const DeliveryPage = require(path.resolve(__dirname, "../pages/DeliveryPage.js"));
const OrderConfirmationPage = require(path.resolve(__dirname, "../pages/OrderConfirmationPage.js"));
const SignInPage = require(path.resolve(__dirname, "../pages/SignInPage.js"));
const OrderPage = require(path.resolve(__dirname, "../pages/OrderPage.js"));
const PaymentPage = require(path.resolve(__dirname, "../pages/PaymentPage.js"));
const SpecificationPage = require(path.resolve(__dirname, '../pages/SpecificationPage.js'));


const pageRegistry = {
  specificationPage: SpecificationPage,
  checkoutPage: CheckoutPage,
  addressPage: AddressPage,
  deliveryPage: DeliveryPage,
  homePage: HomePage,
  orderConfirmationPage: OrderConfirmationPage,
  orderPage: OrderPage,
  paymentPage: PaymentPage,
  proceedPage: ProceedPage,
  singInPage: SignInPage,
};

export function getPage(pageName, page) {
  console.log('Looking for page key:', pageName);
  console.log('Available keys:', Object.keys(pageRegistry));
  const PageClass = pageRegistry[pageName];
  if (!PageClass) throw new Error(`No page class found for "${pageName}"`);
  return new PageClass(page);
}