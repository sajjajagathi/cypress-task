const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Keep state (URL, DOM, localStorage, etc.) between tests in a spec
    // so we can navigate once in a before() and run multiple it() blocks
    // without re-running the whole login/navigation flow.
    testIsolation: false,
    experimentalStudio: true,
    pageLoadTimeout: 120000, // 2 minutes (default is 60000ms)
    setupNodeEvents(on, config) {
      // node events here
    }
  }
});
