import { test, expect } from '@playwright/test';

// 여행 장면이 화면에 고정된 구간에서 0(시작)~1(끝) 위치로 옮긴다.
const scrollTravel = (page, progress) => page.locator('#travel').evaluate((track, progress) => {
  const { top, height } = track.getBoundingClientRect();
  scrollTo({ top: scrollY + top - 60 + (height - track.firstElementChild.clientHeight) * progress, behavior: 'instant' });
}, progress);

for (const width of [320, 390, 768, 1440]) {
  test(`hero, travel map and footer render cleanly at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('여행 전 산들에서 시작하세요.');
    const scene = page.locator('#travel > section');
    await scrollTravel(page, 0);
    await expect(scene).toHaveAttribute('data-step', '0');
    await expect(scene.getByRole('heading')).toHaveText('친구가 어디쯤 날고 있는지 보세요');
    await scrollTravel(page, 1);
    await expect(scene).toHaveAttribute('data-step', '1');
    await expect(scene.getByRole('heading')).toHaveText('함께 다녀온 여행을 지도에 남겨보세요');
    await expect(scene.locator('.pin[data-on]')).toHaveCount(7);

    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    for (const store of ['App Store', 'Google Play']) {
      await page.getByRole('button', { name: `${store} 다운로드 안내` }).click();
      await expect(page.locator('#ai-toast')).toHaveText('산들 앱은 출시 준비 중이에요.');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test('each section fits one laptop screen and the scenes follow the scroll', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 641 });
  await page.goto('/');
  for (const selector of ['main > div', '#phone-story > section', '#travel > section']) {
    expect(await page.locator(selector).first().evaluate(element => element.offsetHeight)).toBe(641 - 60);
  }
  expect(await page.locator('#download-section').evaluate(element => element.offsetHeight)).toBe(641);

  await scrollTravel(page, .3);
  await expect(page.locator('#travel .eta').first()).toHaveText(/^삿포로까지 \d+분$/);
  await scrollTravel(page, .7);
  await expect(page.locator('#travel .pin[data-on]')).toHaveCount(3);
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await expect(page.locator('.wordmark-stage')).toHaveAttribute('data-shown', '');
});
