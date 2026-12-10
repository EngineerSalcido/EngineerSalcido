import { test, expect } from '@playwright/test';

test('loads the hall with no console errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto('/?hud=0');
  await page.waitForFunction(() => window.__XRBB && window.__XRBB.ready);
  await page.evaluate(() => window.__XRBB.ready);
  await page.waitForFunction(() => window.__XRBB.stats().calls > 0);

  const canvas = page.locator('canvas');
  await expect(canvas).toHaveCount(1);

  const opener = await page.evaluate(() => window.__XRBB.stats());
  expect(opener.calls).toBeLessThan(150);
  expect(opener.calls).toBeGreaterThan(5);
  expect(opener.triangles).toBeLessThan(80000);
  expect(opener.triangles).toBeGreaterThan(100);

  await page.goto('/');
  await page.waitForFunction(() => window.__XRBB && window.__XRBB.stats().calls > 0);
  await expect(page.locator('#btn-vr')).toBeVisible();
  await expect(page.locator('#btn-play')).toBeVisible();
  await page.locator('#btn-hall').click();
  await page.waitForFunction(() => window.__XRBB.mode === 'hall');
  await page.locator('[data-zone="quiz"]').click();
  await page.waitForFunction(() => window.__XRBB.mode === 'quiz');

  const after = await page.evaluate(() => window.__XRBB.stats());
  expect(after.calls).toBeLessThan(150);
  expect(errors).toEqual([]);
});
