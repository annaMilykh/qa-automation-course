import type { Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { HomePage } from "./HomePage";

export class PageManager {
  readonly loginPage: LoginPage;
  readonly homePage: HomePage;

  constructor(private readonly page: Page) {
    this.loginPage = new LoginPage(this.page);
    this.homePage = new HomePage(this.page);
  }
}
