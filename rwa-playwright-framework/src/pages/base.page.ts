import type { Page } from "@playwright/test";

export class BasePage {
  protected readonly page: Page;
  protected readonly uri: string;

  constructor(page: Page, uri: string) {
    this.page = page;
    this.uri = uri;
  }

  async navigate(): Promise<void> {
    await this.page.goto(this.uri);
  }
}