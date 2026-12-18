import { test, expect } from '@playwright/test';

for (const width of [320, 390, 768, 1440]) {
  test(`hero, travel map and footer render cleanly at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('공항 가기 전에 산들 먼저 봐요');
    await page.getByRole('button', { name: '안내판 넘기기' }).click();
    await expect(page.locator('.row.small .cell').nth(5)).toHaveAttribute('data-letter', '보', { timeout: 8000 });
    await page.getByRole('button', { name: '안내판 멈추기' }).click();

    await page.locator('#travel').scrollIntoViewIfNeeded();
    await expect(page.locator('#travel .stamp[data-on]')).toHaveCount(4);

    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    for (const store of ['App Store', 'Google Play']) {
      await page.getByRole('button', { name: `${store} 다운로드 안내` }).click();
      await expect(page.locator('#ai-toast')).toHaveText('산들 앱은 출시 준비 중이에요.');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}
