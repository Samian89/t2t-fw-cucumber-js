// Cross-cutting hooks: attach a screenshot on failure for UI scenarios.
const { After, Status } = require('@cucumber/cucumber');

After(async function (scenario) {
  if (scenario.result && scenario.result.status === Status.FAILED && this.page) {
    const image = await this.page.screenshot();
    this.attach(image, 'image/png');
  }
});
