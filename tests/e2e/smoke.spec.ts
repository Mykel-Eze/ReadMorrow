import { expect, test } from '@playwright/test';

test('landing page renders the brand and primary CTA', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /A plan for the pages ahead/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /Start your streak/i })).toBeVisible();
});

test('navigating to signup works', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Get started/i }).first().click();
  await expect(page).toHaveURL(/\/signup/);
});
