class HomePage {
  constructor(page) {
    this.page = page;
    this.textarea = page.locator("textarea");
    this.sendButton = page.locator("button", { hasText: /Send to AI/i });
    this.reply = page.locator("section pre");
  }

  async goto() {
    await this.page.goto("/");
    await this.page.waitForLoadState("networkidle");
  }

  async submitPrompt(text) {
    await this.textarea.fill(text);
    await this.sendButton.click();
  }

  async getReply(timeout = 15000) {
    await this.reply.waitFor({ state: "visible", timeout });
    return this.reply.innerText();
  }
}

export default HomePage;
