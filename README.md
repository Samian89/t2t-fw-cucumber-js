# ShopCart BDD Suite (cucumber-js)

End-to-end BDD suite for the ShopCart demo store, written with
[@cucumber/cucumber](https://github.com/cucumber/cucumber-js) driving Playwright.

## Layout

```
features/
  *.feature                 Gherkin specs (one Feature per file)
  step_definitions/*.js     Given/When/Then glue
  support/world.js          Custom World (browser/page/api lifecycle)
  support/hooks.js          Screenshot-on-failure hook
  pages/*.js                Page Objects
cucumber.js                 Cucumber profiles / config
```

## Run

```bash
npm test                 # all scenarios
npm run test:smoke       # @smoke only
npm run test:api         # @api only
```

Credentials come from `TEST_USER_EMAIL` / `TEST_USER_PASSWORD`; base URL from `BASE_URL`.
