import { expect, test } from '@playwright/test';

test('landing page renders the rebrand and competition paths', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /A plan for the pages ahead/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /run amara’s case/i })).toBeVisible();
  await expect(page.getByText(/synthetic data/i)).toBeVisible();
});

test('evaluation page exposes measured evidence', async ({ page }) => {
  await page.goto('/evaluation');
  await expect(page.getByText('45%')).toBeVisible();
  await expect(page.getByText('100%').first()).toBeVisible();
});
