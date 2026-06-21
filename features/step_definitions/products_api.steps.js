const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I request GET {string}', async function (path) {
  this.response = await this.api.get(path);
  this.body = await this.response.json().catch(() => null);
});

Then('the response status should be {int}', async function (status) {
  expect(this.response.status()).toBe(status);
});

Then('the response body should be a non-empty list', async function () {
  expect(Array.isArray(this.body)).toBe(true);
  expect(this.body.length).toBeGreaterThan(0);
});

Then('each product should have an {string} and a {string}', async function (k1, k2) {
  for (const product of this.body) {
    expect(product).toHaveProperty(k1);
    expect(product).toHaveProperty(k2);
  }
});

Then('the product name should be {string}', async function (name) {
  expect(this.body.name).toBe(name);
});

Then('the response body should contain message {string}', async function (message) {
  expect(this.body.message).toBe(message);
});
