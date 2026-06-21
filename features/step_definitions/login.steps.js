const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');

Given('I am on the login page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.goto();
});

When('I sign in with valid credentials', async function () {
  const email = process.env.TEST_USER_EMAIL || 'shopper@shopcart.test';
  const password = process.env.TEST_USER_PASSWORD || 'correct-horse';
  await this.loginPage.login(email, password);
});

When('I sign in with email {string} and password {string}', async function (email, password) {
  await this.loginPage.login(email, password);
});

Then('I should land on the account dashboard', async function () {
  await expect(this.page).toHaveURL(/\/account/);
});

Then('I should see a greeting with my name', async function () {
  await expect(this.page.getByRole('heading', { name: /welcome back/i })).toBeVisible();
});

Then('I should see an error message {string}', async function (message) {
  await expect(this.loginPage.error).toHaveText(message);
});

Then('I should remain on the login page', async function () {
  await expect(this.page).toHaveURL(/\/login/);
});
