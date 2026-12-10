const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: false,
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    specPattern: "cypress/integration/**/*.feature",
    excludeSpecPattern: "*.js",
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    retries: { runMode: 1, openMode: 0 },
    setupNodeEvents(on, config) {
      require("./cypress/plugins/index.js")(on, config);
      return config;
    },
  },
});
