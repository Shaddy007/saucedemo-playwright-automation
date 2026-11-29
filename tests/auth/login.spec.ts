
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { Menu } from '../../components/Menu';

test('AUTH-001 | Login with valid credentials @smoke @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Arrange
  await loginPage.goto();

  // Act
  await loginPage.login('standard_user', 'secret_sauce');

  // Assert
  await expect(page).toHaveURL('/inventory.html');
});

test('AUTH-002 | Login with a locked-out user @negative @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Arrange
  await loginPage.goto();

  // Act
  await loginPage.login('locked_out_user', 'secret_sauce');

  // Assert
  await expect(loginPage.errorMessage).toBeVisible();

  await expect(loginPage.errorMessage).toHaveText(
    'Epic sadface: Sorry, this user has been locked out.'
  );

  await expect(page).toHaveURL('/');
});

test('AUTH-003 | Login with incorrect password @negative @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Arrange
  await loginPage.goto();

  // Act
  await loginPage.login('standard_user', 'wrong_password');

  // Assert
  await expect(loginPage.errorMessage).toBeVisible();

  await expect(loginPage.errorMessage).toHaveText(
    'Epic sadface: Username and password do not match any user in this service'
  );

  await expect(page).toHaveURL('/');
});

test('AUTH-004 | Login with empty username @negative @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Arrange
  await loginPage.goto();

  // Act
  await loginPage.login('', 'secret_sauce');

  // Assert
  await expect(loginPage.errorMessage).toBeVisible();

  await expect(loginPage.errorMessage).toHaveText(
    'Epic sadface: Username is required'
  );

  await expect(page).toHaveURL('/');
});

test('AUTH-005 | Login with empty password @negative @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Arrange
  await loginPage.goto();

  // Act
  await loginPage.login('standard_user', '');

  // Assert
  await expect(loginPage.errorMessage).toBeVisible();

  await expect(loginPage.errorMessage).toHaveText(
    'Epic sadface: Password is required'
  );

  await expect(page).toHaveURL('/');
});

test('AUTH-006 | Verify successful logout @smoke @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const menu = new Menu(page);

  // Arrange
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL('/inventory.html');

  // Act
  await menu.logout();

  // Assert
  await expect(page).toHaveURL('/');
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
});

test('AUTH-007 | Verify protected page access without login @negative @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Act
  await page.goto('/inventory.html');

  // Assert
  await expect(page).toHaveURL('/');

  await expect(loginPage.errorMessage).toBeVisible();

  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: You can only access '/inventory.html' when you are logged in."
  );

  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
});

test('AUTH-008 | Verify login error message dismissal @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Arrange
  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_password');
  await expect(loginPage.errorMessage).toBeVisible();

  // Act
  await loginPage.dismissError();

  // Assert
  await expect(loginPage.errorMessage).toBeHidden();
  await expect(page).toHaveURL('/');
  await expect(loginPage.usernameInput).toBeEditable();
  await expect(loginPage.passwordInput).toBeEditable();
  await expect(loginPage.loginButton).toBeEnabled();
});
