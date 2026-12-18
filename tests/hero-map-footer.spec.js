import { test, expect } from '@playwright/test';

for (const width of [320, 390, 768, 1440]) {
  test(`hero, travel map and footer render cleanly at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('여행 전 산들에서 시작하세요.');
    await page.getByRole('button', { name: '주차 안내' }).click();
    await expect(page.locator('.device')).toContainText('주차요금 계산하기');

    for (const card of await page.locator('#travel article').all()) {
      await card.scrollIntoViewIfNeeded();
      await card.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await expect(card).toHaveAttribute('data-on', '');
    }

    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    for (const store of ['App Store', 'Google Play']) {
      await page.getByRole('button', { name: `${store} 다운로드 안내` }).click();
      await expect(page.locator('#ai-toast')).toHaveText('산들 앱은 출시 준비 중이에요.');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}
