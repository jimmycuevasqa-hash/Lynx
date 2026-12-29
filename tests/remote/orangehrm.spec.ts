import { test, expect } from '@playwright/test';

test('OrangeHRM public demo login', async ({ page }) => {
  await page.goto('/web/index.php/auth/login');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await page.getByPlaceholder('Username').fill(process.env.REMOTE_USERNAME ?? 'Admin');
  await page.getByPlaceholder('Password').fill(process.env.REMOTE_PASSWORD ?? 'admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/dashboard\/index/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
