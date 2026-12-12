import { defineConfig } from "playwright/test";

export default defineConfig({
  testDir: "./e2e",
  outputDir: "./playwright-output/e2e",
  reporter: "list",
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    channel: "chrome",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
});
