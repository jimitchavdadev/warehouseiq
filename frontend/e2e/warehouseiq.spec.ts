import { test, expect } from '@playwright/test';

test('WarehouseIQ scans barcode, handles missing barcode, creates task, and completes task', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (msg) => { if (msg.type() === 'error' && !msg.text().includes('Failed to load resource')) consoleErrors.push(msg.text()); });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'WarehouseIQ Operations' })).toBeVisible();
  await expect(page.getByText('BC-1001-A')).toBeVisible();

  await page.getByLabel('Barcode').fill('UNKNOWN-BC');
  await page.getByRole('button', { name: 'Submit Scan' }).click();
  await expect(page.getByRole('alert')).toContainText('not found');

  await page.getByLabel('Barcode').fill('BC-1001-A');
  await page.getByLabel('Quantity Delta').fill('-2');
  await page.getByRole('button', { name: 'Submit Scan' }).click();
  await expect(page.getByRole('status')).toContainText('Scanned BC-1001-A');

  await page.getByRole('button', { name: 'Queue Task' }).click();
  await expect(page.getByRole('status')).toContainText('Queued task TSK-');

  await page.getByRole('button', { name: 'Complete' }).first().click();
  await expect(page.getByRole('status')).toContainText('Task marked COMPLETED');
  await page.screenshot({ path: '../test-results/warehouseiq-desktop.png', fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: '../test-results/warehouseiq-mobile.png', fullPage: true });
  expect(consoleErrors).toEqual([]);
});
