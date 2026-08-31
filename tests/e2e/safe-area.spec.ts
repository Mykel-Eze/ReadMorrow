import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/**
 * index.html opts into `viewport-fit=cover` + `black-translucent`, so an iOS
 * home-screen PWA paints *under* the status bar and home indicator. Chromium
 * never reports a real inset, so we simulate a notch by overriding the
 * `--safe-*` vars that every edge surface in the shell reads.
 */
const TOP_INSET = 44;
const BOTTOM_INSET = 34;

async function simulateNotch(page: Page) {
  await page.addStyleTag({
    content: `:root { --safe-top: ${TOP_INSET}px; --safe-bottom: ${BOTTOM_INSET}px; }`,
  });
}

test('marketing header clears the status-bar inset', async ({ page }) => {
  await page.goto('/');
  await simulateNotch(page);

  const header = page.locator('header').first();
  await expect(header).toHaveCSS('padding-top', `${TOP_INSET}px`);

  // Padded is not enough — the brand mark must actually start below the clock.
  const logo = page.getByRole('link', { name: /ReadMorrow home/i }).first();
  const logoBox = await logo.boundingBox();
  expect(logoBox?.y ?? 0).toBeGreaterThanOrEqual(TOP_INSET);

  // ...and the bar must have *grown* to fill the inset rather than been pushed
  // down, otherwise scrolled content shows through behind the status bar.
  const headerBox = await header.boundingBox();
  expect(headerBox?.y).toBe(0);
  expect(headerBox?.height ?? 0).toBeGreaterThanOrEqual(TOP_INSET + 64);
});

test('header still sits flush at the top with no inset', async ({ page }) => {
  await page.goto('/');
  const header = page.locator('header').first();
  await expect(header).toHaveCSS('padding-top', '0px');
});
