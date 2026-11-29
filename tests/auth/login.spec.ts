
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
