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

  test("Empty username displays required validation", async ({ pages }) => {
    const loginPage = pages.loginPage;

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
    });

    await test.step("Focus and blur empty username", async () => {
      await loginPage.usernameInput.focus();
      await loginPage.usernameInput.blur();
    });

    await test.step("Verify username validation and button state", async () => {
      await expect(loginPage.usernameHelperText).toHaveText(
        "Username is required",
      );
      await expect(loginPage.signInButton).toBeDisabled();
    });
  });

  const passwordBoundaryCases = [
    {
      password: "abc",
      length: 3,
      expectedValid: false,
      expectedValidation: "Password must contain at least 4 characters",
    },
    {
      password: "abcd",
      length: 4,
      expectedValid: true,
      expectedValidation: null,
    },
    {
      password: "abcde",
      length: 5,
      expectedValid: true,
      expectedValidation: null,
    },
  ] as const;

  for (const passwordCase of passwordBoundaryCases) {
    test(`Password minimum length boundary: ${passwordCase.length} characters`, async ({
      pages,
    }) => {
      const loginPage = pages.loginPage;

      await test.step("Open sign in page", async () => {
        await loginPage.navigate();
      });

      await test.step("Enter a username and boundary password", async () => {
        await loginPage.usernameInput.fill("boundary-user");
        await loginPage.passwordInput.fill(passwordCase.password);
        await loginPage.passwordInput.blur();

        await expect(loginPage.usernameInput).toHaveValue("boundary-user");
        await expect(loginPage.passwordInput).toHaveValue(
          passwordCase.password,
        );
      });

      await test.step("Verify password validation and button state", async () => {
        if (passwordCase.expectedValid) {
          await expect(loginPage.passwordHelperText).not.toBeVisible();
          await expect(loginPage.signInButton).toBeEnabled();
        } else {
          await expect(loginPage.passwordHelperText).toHaveText(
            passwordCase.expectedValidation,
          );
          await expect(loginPage.signInButton).toBeDisabled();
        }
      });
    });
  }

  test("Sign In button state follows form validation", async ({ pages }) => {
    const loginPage = pages.loginPage;

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
    });

    await test.step("Trigger username required validation", async () => {
      await loginPage.usernameInput.focus();
      await loginPage.usernameInput.blur();

      await expect(loginPage.signInButton).toBeDisabled();
    });

    await test.step("Keep Sign In disabled with empty username and valid-length password", async () => {
      await loginPage.passwordInput.fill("abcd");
      await loginPage.passwordInput.blur();

      await expect(loginPage.usernameInput).toHaveValue("");
      await expect(loginPage.passwordInput).toHaveValue("abcd");
      await expect(loginPage.signInButton).toBeDisabled();
    });

    await test.step("Enter valid username and password", async () => {
      await loginPage.usernameInput.fill("non-empty-username");
      await loginPage.passwordInput.fill("abcd");
      await loginPage.passwordInput.blur();

      await expect(loginPage.usernameInput).toHaveValue("non-empty-username");
      await expect(loginPage.passwordInput).toHaveValue("abcd");
    });

    await test.step("Verify valid form enables Sign In", async () => {
      await expect(loginPage.usernameHelperText).not.toBeVisible();
      await expect(loginPage.passwordHelperText).not.toBeVisible();
      await expect(loginPage.signInButton).toBeEnabled();
    });

    await test.step("Clear password and verify invalid form disables Sign In", async () => {
      await loginPage.passwordInput.fill("");
      await loginPage.passwordInput.blur();

      await expect(loginPage.passwordInput).toHaveValue("");
      await expect(loginPage.signInButton).toBeDisabled();
    });
  });

  test("Password field masks entered text", async ({ pages }) => {
    const loginPage = pages.loginPage;

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
    });

    await test.step("Verify password field uses password masking", async () => {
      await expect(loginPage.passwordInput).toHaveAttribute("type", "password");

      await loginPage.passwordInput.fill("masking-check-value");

      await expect(loginPage.passwordInput).toHaveValue("masking-check-value");
      await expect(loginPage.passwordInput).toHaveAttribute("type", "password");
    });
  });

  test("User can sign in with valid credentials", async ({ pages, page }) => {
    const loginPage = pages.loginPage;

    const username = getEnvVar("TEST_USERNAME");
    const password = getEnvVar("TEST_PASSWORD");

    await test.step("Open sign in page and verify form", async () => {
      await loginPage.navigate();

      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.signInButton).toBeVisible();
    });

    const expectedHomeUrl = new URL("/", page.url()).href;

    await test.step("Enter username", async () => {
      await loginPage.usernameInput.fill(username);
      await expect(loginPage.usernameInput).toHaveValue(/.+/);
    });

    await test.step("Enter password", async () => {
      await loginPage.passwordInput.fill(password);
      await expect(loginPage.passwordInput).toHaveValue(/.+/);
    });

    await test.step("Submit form and verify successful sign in", async () => {
      await loginPage.signInButton.click();

      await expect(page).toHaveURL(expectedHomeUrl);
      await expect(pages.homePage.username).toBeVisible();
      const authenticatedUserMatches = await pages.homePage.username.evaluate(
        (element, expectedUsername) =>
          element.textContent?.trim() === `@${expectedUsername}`,
        username,
      );
      expect(authenticatedUserMatches).toBe(true);
    });
  });

  test("Sign in rejects an invalid username", async ({ pages, page }) => {
    const loginPage = pages.loginPage;
    const invalidUsername = `unknown-user-${Date.now()}`;
    const password = getEnvVar("TEST_PASSWORD");

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
      await expect(loginPage.signInButton).toBeVisible();
    });

    await test.step("Enter an unknown username and a frontend-valid password", async () => {
      await loginPage.usernameInput.fill(invalidUsername);
      await loginPage.passwordInput.fill(password);

      await expect(loginPage.usernameInput).toHaveValue(invalidUsername);
      await expect(loginPage.passwordInput).toHaveValue(/.+/);
      await expect(loginPage.signInButton).toBeEnabled();
    });

    await test.step("Submit credentials and verify authentication is rejected", async () => {
      await loginPage.signInButton.click();

      await expect(loginPage.signInError).toHaveText(
        "Username or password is invalid",
      );
      await expect(page).toHaveURL(/\/signin$/);
    });
  });

  test("Sign in rejects an incorrect password", async ({ pages, page }) => {
    const loginPage = pages.loginPage;
    const username = getEnvVar("TEST_USERNAME");
    const validPassword = getEnvVar("TEST_PASSWORD");
    const incorrectPassword = validPassword.startsWith("x")
      ? "y".repeat(16)
      : "x".repeat(16);

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
      await expect(loginPage.signInButton).toBeVisible();
    });

    await test.step("Enter a known username and a different password", async () => {
      await loginPage.usernameInput.fill(username);
      await loginPage.passwordInput.fill(incorrectPassword);

      await expect(loginPage.usernameInput).toHaveValue(/.+/);
      await expect(loginPage.passwordInput).toHaveValue(incorrectPassword);
      await expect(loginPage.signInButton).toBeEnabled();
    });

    await test.step("Submit credentials and verify authentication is rejected", async () => {
      await loginPage.signInButton.click();

      await expect(loginPage.signInError).toHaveText(
        "Username or password is invalid",
      );
      await expect(page).toHaveURL(/\/signin$/);
    });
  });

  test("User can sign in after a failed attempt without page reload", async ({
    pages,
    page,
  }) => {
    const loginPage = pages.loginPage;
    const username = getEnvVar("TEST_USERNAME");
    const validPassword = getEnvVar("TEST_PASSWORD");
    const incorrectPassword = validPassword.startsWith("x")
      ? "y".repeat(16)
      : "x".repeat(16);

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
      await expect(loginPage.signInButton).toBeVisible();
    });

    const expectedHomeUrl = new URL("/", page.url()).href;

    await test.step("Submit an incorrect password and verify rejection", async () => {
      await loginPage.usernameInput.fill(username);
      await loginPage.passwordInput.fill(incorrectPassword);

      await expect(loginPage.usernameInput).toHaveValue(/.+/);
      await expect(loginPage.passwordInput).toHaveValue(incorrectPassword);
      await expect(loginPage.signInButton).toBeEnabled();
      await loginPage.signInButton.click();

      await expect(loginPage.signInError).toHaveText(
        "Username or password is invalid",
      );
      await expect(page).toHaveURL(/\/signin$/);
    });

    const documentTimeOrigin = await page.evaluate(
      () => performance.timeOrigin,
    );

    await test.step("Replace the failed credentials with valid credentials", async () => {
      await loginPage.usernameInput.fill(username);
      await loginPage.passwordInput.fill(validPassword);

      await expect(loginPage.usernameInput).toHaveValue(/.+/);
      await expect(loginPage.passwordInput).toHaveValue(/.+/);
      await expect(loginPage.signInButton).toBeEnabled();
    });

    await test.step("Submit valid credentials and verify in-page authentication", async () => {
      await loginPage.signInButton.click();

      await expect(page).toHaveURL(expectedHomeUrl);
      await expect(pages.homePage.username).toBeVisible();
      const authenticatedUserMatches = await pages.homePage.username.evaluate(
        (element, expectedUsername) =>
          element.textContent?.trim() === `@${expectedUsername}`,
        username,
      );
      expect(authenticatedUserMatches).toBe(true);

      const currentDocumentTimeOrigin = await page.evaluate(
        () => performance.timeOrigin,
      );
      expect(currentDocumentTimeOrigin).toBe(documentTimeOrigin);
    });
  });

  test("Remember me checkbox can be toggled", async ({ pages }) => {
    const loginPage = pages.loginPage;

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
      await expect(loginPage.rememberMeCheckbox).toBeVisible();
    });

    await test.step("Check Remember me", async () => {
      await loginPage.rememberMeCheckbox.check();

      await expect(loginPage.rememberMeCheckbox).toBeChecked();
    });

    await test.step("Uncheck Remember me", async () => {
      await loginPage.rememberMeCheckbox.uncheck();

      await expect(loginPage.rememberMeCheckbox).not.toBeChecked();
    });
  });

  test("Sign Up link opens the registration page", async ({ pages, page }) => {
    const loginPage = pages.loginPage;

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
      await expect(loginPage.signUpLink).toBeVisible();
    });

    await test.step("Trigger Username validation with focus and blur", async () => {
      await loginPage.usernameInput.focus();
      await loginPage.usernameInput.blur();
      await expect(loginPage.usernameHelperText).toHaveText(
        "Username is required",
      );
    });

    await test.step("Open registration page", async () => {
      await loginPage.signUpLink.click();

      await expect(page).toHaveURL(/\/signup$/);
      await expect(pages.signUpPage.title).toBeVisible();
      await expect(pages.signUpPage.title).toHaveText("Sign Up");
    });
  });

  test("User can sign in using Enter key with valid credentials", async ({
    pages,
    page,
  }) => {
    const loginPage = pages.loginPage;
    const username = getEnvVar("TEST_USERNAME");
    const password = getEnvVar("TEST_PASSWORD");

    await test.step("Open sign in page", async () => {
      await loginPage.navigate();
      await expect(loginPage.signInButton).toBeVisible();
    });

    const expectedHomeUrl = new URL("/", page.url()).href;

    await test.step("Enter valid credentials", async () => {
      await loginPage.usernameInput.fill(username);
      await loginPage.passwordInput.fill(password);

      await expect(loginPage.usernameInput).toHaveValue(/.+/);
      await expect(loginPage.passwordInput).toHaveValue(/.+/);
      await expect(loginPage.signInButton).toBeEnabled();
    });

    await test.step("Submit with Enter and verify successful sign in", async () => {
      await loginPage.passwordInput.press("Enter");

      await expect(page).toHaveURL(expectedHomeUrl);
      await expect(pages.homePage.username).toBeVisible();
      const authenticatedUserMatches = await pages.homePage.username.evaluate(
        (element, expectedUsername) =>
          element.textContent?.trim() === `@${expectedUsername}`,
        username,
      );
      expect(authenticatedUserMatches).toBe(true);
    });
  });
});
