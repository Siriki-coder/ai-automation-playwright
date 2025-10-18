import { test, expect } from "@playwright/test";
import HomePage from "../pages/home.page";

test.describe("AI prompt flow", () => {
  test("submits prompt and receives reply", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(page).toHaveTitle(/AI Automation|Playwright/i);

    const samplePrompt = "Write a one-line friendly greeting with your name.";
    await home.submitPrompt(samplePrompt);

    const reply = await home.getReply(20000);
    expect(reply.length).toBeGreaterThan(5);
  });
});
