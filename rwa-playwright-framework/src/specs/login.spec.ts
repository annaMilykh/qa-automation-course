import { test, expect } from "../fixtures";
import { getEnvVar } from "../utils/envVar.util";

test.describe("Sign in", () => {
  test("Sign in form displays required fields", async ({ pages }) => {
    const loginPage = pages.loginPage;

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
    });

    await test.step("Verify required fields are visible", async () => {
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.signInButton).toBeVisible();
    });
  });

  test("User can sign in with valid credentials", async ({ pages }) => {
    const loginPage = pages.loginPage;

    const username = getEnvVar("TEST_USERNAME");
    const password = getEnvVar("TEST_PASSWORD");

    await test.step("Open sign in page and verify form", async () => {
      await loginPage.navigate();

      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.signInButton).toBeVisible();
    });

    await test.step("Enter username", async () => {
      await loginPage.usernameInput.fill(username);
      await expect(loginPage.usernameInput).toHaveValue(username);
    });

    await test.step("Enter password", async () => {
      await loginPage.passwordInput.fill(password);
      await expect(loginPage.passwordInput).toHaveValue(password);
    });

    await test.step("Submit form and verify successful sign in", async () => {
      await loginPage.signInButton.click();

      await expect(pages.homePage.username).toBeVisible();
      await expect(pages.homePage.username).toContainText(username);
    });
  });
});
