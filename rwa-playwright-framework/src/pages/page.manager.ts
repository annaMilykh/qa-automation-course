import type { Page } from "@playwright/test";
import { LoginPage } from "./login.page";
import { HomePage } from "./home.page";
import { SignUpPage } from "./sign-up.page";

export class PageManager {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get loginPage(): LoginPage {
    return new LoginPage(this.page);
  }

  get homePage(): HomePage {
    return new HomePage(this.page);
  }

  get signUpPage(): SignUpPage {
    return new SignUpPage(this.page);
  }
}
