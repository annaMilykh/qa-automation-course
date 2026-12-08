import type { Page } from "@playwright/test";
import { LoginPage } from "./login.page";
import { HomePage } from "./home.page";

export class PageManager {
  private readonly page: Page;

  readonly loginPage: LoginPage;
  readonly homePage: HomePage;

  constructor(page: Page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.homePage = new HomePage(this.page);
  }
}
