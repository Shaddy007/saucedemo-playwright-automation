export default {
  name: 'SauceDemo Public Automation Report',

  output: './test-results/public-allure-report',

  historyPath: './test-results/public-allure-history.jsonl',

  appendHistory: true,

  plugins: {
    awesome: {
      options: {
        reportName: 'SauceDemo E-commerce E2E Automation',

        reportLanguage: 'en',

        singleFile: true,

        groupBy: [
          'epic',
          'feature',
          'story',
          'browserProject',
        ],
      },
    },
  },

  categories: {
    rules: [
      {
        name: 'Known Application Defects',
        matchers: {
          statuses: ['failed'],
          message: /Expected failure: BUG-/i,
        },
      },
      {
        name: 'Unexpected Test Failures',
        matchers: {
          statuses: ['failed'],
        },
      },
      {
        name: 'Broken Test Executions',
        matchers: {
          statuses: ['broken'],
        },
      },
    ],
  },
};