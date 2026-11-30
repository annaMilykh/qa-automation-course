import type { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  get usernameInput(): Locator {
    return this.page.getByTestId("signin-username").locator("input");
  }

  get passwordInput(): Locator {
    return this.page.getByTestId("signin-password").locator("input");
  }

  get signInButton(): Locator {
    return this.page.getByTestId("signin-submit");
  }

  async openLoginPage(): Promise<void> {
    await this.open("/signin");
  }
}
