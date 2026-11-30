import { test, expect } from "../fixtures/testFixtures";
import { getEnvVar } from "../utils/getEnvVar";

test("Sign in form displays required fields", async ({ pages }) => {
  const loginPage = pages.loginPage;

  await loginPage.openLoginPage();

  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.signInButton).toBeVisible();
});

test("User can sign in with valid credentials", async ({ pages }) => {
  const loginPage = pages.loginPage;

  const username = getEnvVar("TEST_USERNAME");
  const password = getEnvVar("TEST_PASSWORD");

  await loginPage.openLoginPage();

  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.signInButton).toBeVisible();

  await loginPage.usernameInput.fill(username);
  await expect(loginPage.usernameInput).toHaveValue(username);

  await loginPage.passwordInput.fill(password);
  await expect(loginPage.passwordInput).toHaveValue(password);

  await loginPage.signInButton.click();

  await expect(pages.homePage.username).toBeVisible();
  await expect(pages.homePage.username).toContainText(username);
});
