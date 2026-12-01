export default {
  name: 'SauceDemo E-commerce Automation Report',

  output: './allure-report',

  historyPath: './allure-history.jsonl',

  appendHistory: true,

  plugins: {
    awesome: {
      options: {
        reportName: 'SauceDemo E-commerce E2E Test Automation',

        reportLanguage: 'en',

        singleFile: false,

        groupBy: [
          'epic',
          'feature',
          'story',
        ],
      },
    },
  },

  categories: {
    rules: [
      {
        name: 'Execution Timeouts',
        matchers: {
          statuses: ['failed', 'broken'],
          message: /timeout|timed out/i,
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
