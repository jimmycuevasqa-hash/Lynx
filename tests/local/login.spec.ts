import { test, expect } from '../../fixtures';
import credentials from '../../demo/credentials.json';

test('valid credentials open the dashboard', async ({ loginPage, dashboardPage }) => {
  await test.step('Sign in', async () => {
    await loginPage.goto();
    await loginPage.signIn(credentials.username, credentials.password);
  });
  await test.step('Verify dashboard', async () => {
    await dashboardPage.expectVisible();
  });
});

test('invalid credentials show a useful error', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.signIn(credentials.username, 'incorrect-demo-password');
  await loginPage.expectError('Credenciales inválidas');
  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
});

test('sign out returns to the login page', async ({ loginPage, dashboardPage, page }) => {
  await loginPage.goto();
  await loginPage.signIn(credentials.username, credentials.password);
  await dashboardPage.expectVisible();
  await dashboardPage.signOut();
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
});
