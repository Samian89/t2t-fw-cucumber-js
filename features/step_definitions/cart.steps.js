const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { CartPage } = require('../pages/cart.page');

Given('I am viewing the product catalog', async function () {
  this.cartPage = new CartPage(this.page);
  await this.cartPage.gotoProducts();
});

When('I add {string} to the cart', async function (product) {
  await this.cartPage.addProduct(product);
});

Then('the cart count should be {int}', async function (expected) {
  await expect(this.cartPage.cartBadge).toHaveText(String(expected));
});

Then('the cart page should list {int} items', async function (expected) {
  await this.cartPage.openCart();
  await expect(this.page.getByTestId('cart-item')).toHaveCount(expected);
});
