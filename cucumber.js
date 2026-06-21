// Cucumber-js configuration (profiles)
module.exports = {
  default: {
    requireModule: [],
    require: ['features/support/**/*.js', 'features/step_definitions/**/*.js'],
    format: [
      'progress-bar',
      ['html', 'reports/cucumber-report.html'],
      ['json', 'reports/cucumber-report.json']
    ],
    formatOptions: { snippetInterface: 'async-await' },
    publishQuiet: true,
    worldParameters: {
      baseUrl: process.env.BASE_URL || 'https://demo.shopcart.test',
      headless: process.env.HEADLESS !== 'false'
    }
  }
};
