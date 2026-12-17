import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class SignUpPage extends BasePage {
  constructor(page: Page) {
    super(page, "/signup");
  }

  get title(): Locator {
    return this.page.getByTestId("signup-title");
  }
}
