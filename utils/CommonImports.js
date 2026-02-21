const { expect } = require("@playwright/test");
const BasePage = require("./BasePage.js");
const { getPage } = require('../utils/PageFactory.js');
const { PageTypes } = require('../utils/PageTypes.js');

module.exports = {
  expect,
  BasePage,
  getPage,
  PageTypes,
};