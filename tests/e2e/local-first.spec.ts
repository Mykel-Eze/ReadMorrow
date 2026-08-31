import { expect, test } from '@playwright/test';

test('runs the Amara demo without backend requests and survives reload', async ({ page }) => {
  const remoteRequests: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (!['localhost', '127.0.0.1'].includes(url.hostname)) remoteRequests.push(request.url());
  });
  await page.goto('/demo');
  await page.getByRole('link', { name: /open amara’s case/i }).click();
  await page.getByRole('button', { name: /build my plan/i }).click();
  await expect(page.getByRole('heading', { level: 1, name: /needs your approval/i })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: /needs your approval/i })).toBeVisible();
  expect(remoteRequests).toEqual([]);
});
