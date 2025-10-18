import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e/tests",
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  use: {
    headless: true,
    baseURL: process.env.E2E_BASE_URL || "http://localhost:3000",
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10_000,
    trace: "on-first-retry"
  },
  reporter: [
    ["list"],
    ["html", { outputFolder: "e2e-report", open: "never" }],
    ["junit", { outputFile: "e2e-results/results.xml" }]
  ]
});
