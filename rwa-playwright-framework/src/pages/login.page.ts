import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page, "/signin");
  }

  get usernameInput(): Locator {
    return this.page.getByTestId("signin-username").locator("input");
  }

  get passwordInput(): Locator {
    return this.page.getByTestId("signin-password").locator("input");
  }

  get signInButton(): Locator {
    return this.page.getByTestId("signin-submit");
  }

  get usernameHelperText(): Locator {
    return this.page.locator("#username-helper-text");
  }

  get passwordHelperText(): Locator {
    return this.page.locator("#password-helper-text");
  }

  get signInError(): Locator {
    return this.page.getByTestId("signin-error");
  }

  get rememberMeCheckbox(): Locator {
    return this.page.getByRole("checkbox", { name: "Remember me" });
  }

  get signUpLink(): Locator {
    return this.page.getByTestId("signup");
  }
}
