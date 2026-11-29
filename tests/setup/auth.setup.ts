
import { test as setup, expect } from '../../fixtures/testFixtures';
import userData from '../../test-data/users.json';
import { mkdir } from 'node:fs/promises';

const { users, passwords } = userData;

const authFile = 'playwright/.auth/standard-user.json';

setup('Authenticate standard user', async ({ page, loginPage }) => {
  // Open the login page
  await loginPage.goto();

  // Authenticate using valid credentials
  await loginPage.login(users.standard, passwords.valid);

  // Verify successful authentication
  await expect(page).toHaveURL('/inventory.html');

  // Create the authentication directory
  await mkdir('playwright/.auth', { recursive: true });

  // Save the authenticated browser state
  await page.context().storageState({ path: authFile });
});
