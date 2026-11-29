import type { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  get username(): Locator {
    return this.page.getByTestId("sidenav-username");
  }
}
