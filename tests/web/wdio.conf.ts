import type { Options } from "@wdio/types";

export const config: Options.WebdriverIO = {
  runner: "local",

  specs: ["./tests/**/*.test.ts"],
  maxInstances: 1,

  capabilities: [
    {
      "browserName": "chrome",
      "goog:chromeOptions": {
        args: [
          "--no-sandbox",
          "--disable-dev-shm-usage",
          "--window-size=1400,900",
        ],
      },
    },
  ],

  logLevel: "info",
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  framework: "mocha",
  reporters: ["spec"],

  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },
};
