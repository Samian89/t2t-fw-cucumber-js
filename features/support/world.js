// Custom Cucumber World — owns the Playwright browser/page lifecycle.
const { setWorldConstructor, World, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium, request } = require('playwright');

setDefaultTimeout(60 * 1000);

class ShopCartWorld extends World {
  constructor(options) {
    super(options);
    this.baseUrl = options.parameters.baseUrl;
    this.headless = options.parameters.headless;
    this.browser = null;
    this.context = null;
    this.page = null;
    this.api = null;
    this.response = null; // last API response (for API scenarios)
  }

  async open() {
    this.browser = await chromium.launch({ headless: this.headless });
    this.context = await this.browser.newContext({ baseURL: this.baseUrl });
    this.page = await this.context.newPage();
  }

  async openApi() {
    this.api = await request.newContext({ baseURL: this.baseUrl });
  }

  async close() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
    if (this.api) await this.api.dispose();
  }
}

setWorldConstructor(ShopCartWorld);

Before({ tags: '@api' }, async function () {
  await this.openApi();
});

Before({ tags: 'not @api' }, async function () {
  await this.open();
});

After(async function () {
  await this.close();
});

module.exports = { ShopCartWorld };
