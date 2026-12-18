import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('useControllableState · 覆盖受控、非受控与监听分支', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#cs-uncontrolled-state')).toHaveText('alpha');
  await expect(page.locator('#cs-silent-state')).toHaveText('silent');
  await expect(page.locator('#cs-controlled-state')).toHaveText('parent-1');
  await captureStep(page, testInfo, '01-entry', {
    selector: '#cs-uncontrolled-input',
    kind: 'focus',
  });

  await page.locator('#cs-uncontrolled-input').fill('beta');
  await expect(page.locator('#cs-uncontrolled-state')).toHaveText('beta');
  await expect(page.locator('#cs-uncontrolled-log')).toHaveText('beta');

  await page.locator('#cs-silent-btn').click();
  await expect(page.locator('#cs-silent-state')).toHaveText('silent-2');

  await page.locator('#cs-controlled-set').click();
  await expect(page.locator('#cs-controlled-state')).toHaveText('parent-1');
  await expect(page.locator('#cs-controlled-log')).toHaveText('local-write');

  await page.locator('#cs-controlled-next').click();
  await expect(page.locator('#cs-controlled-state')).toHaveText('parent-2');

  await page.locator('#cs-controlled-clear').click();
  await expect(page.locator('#cs-controlled-state')).toHaveText('parent-2');

  await page.locator('#cs-controlled-set').click();
  await expect(page.locator('#cs-controlled-state')).toHaveText('local-write');

  await page.locator('#cs-controlled-next').click();
  await expect(page.locator('#cs-controlled-state')).toHaveText('parent-2');
  await captureStep(page, testInfo, '02-result', { selector: '#cs-controlled', kind: 'after' });

  expect(errors).toEqual([]);
});
