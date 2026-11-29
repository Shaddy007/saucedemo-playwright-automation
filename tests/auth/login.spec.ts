
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('AUTH-001 | Login with valid credentials @smoke @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Arrange
  await loginPage.goto();

  // Act
  await loginPage.login('standard_user', 'secret_sauce');

  // Assert
  await expect(page).toHaveURL('/inventory.html');
});

test('AUTH-002 | Verify login with a locked-out user @negative @regression', async ({ page }) => {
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
