const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Keep state (URL, DOM, localStorage, etc.) between tests in a spec
    // so we can navigate once in a before() and run multiple it() blocks
    // without re-running the whole login/navigation flow.
    testIsolation: false,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
