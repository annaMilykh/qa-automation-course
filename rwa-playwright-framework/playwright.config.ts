import { config } from "dotenv";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

config({ path: path.resolve(__dirname, ".env") });

export default defineConfig({
  testDir: "./src/specs",

  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  reporter: "html",

  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    testIdAttribute: "data-test",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
