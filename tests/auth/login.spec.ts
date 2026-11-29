
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { Menu } from '../../components/Menu';
import userData from '../../test-data/users.json';

const { users, passwords } = userData;

// Positive login test
test('AUTH-001 | Login with valid credentials @smoke @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Arrange
  await loginPage.goto();

  // Act
  await loginPage.login(users.standard, passwords.valid);

  // Assert
  await expect(page).toHaveURL('/inventory.html');
});

// Negative login test datasets
const negativeLoginCases = [
  {
    id: 'AUTH-002',
    title: 'Login with a locked-out user',
    username: users.lockedOut,
    password: passwords.valid,
    expectedError: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    id: 'AUTH-003',
    title: 'Login with incorrect password',
    username: users.standard,
    password: passwords.invalid,
    expectedError: 'Epic sadface: Username and password do not match any user in this service',
  },
  {
    id: 'AUTH-004',
    title: 'Login with empty username',
    username: '',
    password: passwords.valid,
    expectedError: 'Epic sadface: Username is required',
  },
  {
    id: 'AUTH-005',
    title: 'Login with empty password',
    username: users.standard,
    password: '',
    expectedError: 'Epic sadface: Password is required',
  },
];

// Data-driven negative login tests
for (const testCase of negativeLoginCases) {
  test(`${testCase.id} | ${testCase.title} @negative @regression`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Arrange
    await loginPage.goto();

    // Act
    await loginPage.login(
      testCase.username,
      testCase.password
    );

    // Assert
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(testCase.expectedError);
    await expect(page).toHaveURL('/');
  });
}

// Logout test
test('AUTH-006 | Verify successful logout @smoke @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const menu = new Menu(page);

  // Arrange
  await loginPage.goto();
  await loginPage.login(users.standard, passwords.valid);
  await expect(page).toHaveURL('/inventory.html');

  // Act
  await menu.logout();

  // Assert
  await expect(page).toHaveURL('/');
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
});

// Unauthorized page access test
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

// Error dismissal test
test('AUTH-008 | Verify login error message dismissal @regression', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Arrange
  await loginPage.goto();
  await loginPage.login(users.standard, passwords.invalid);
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
