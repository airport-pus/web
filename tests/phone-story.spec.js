import { test, expect } from '@playwright/test';

for (const width of [390, 1440]) {
  test(`phone stays pinned as features change in both directions at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await expect(page.locator('.scene')).toHaveAttribute('data-motion', '');
    await page.evaluate(() => document.fonts.ready);

    const story = page.locator('#phone-story');
    const phone = story.locator('.device');
    const active = story.locator('.feature-nav [aria-pressed=true]');
    const titles = ['운항정보', '공항 혼잡도', '주차 안내', '내 항공권'];
    let initial;
    for (const step of [0, 1, 2, 3, 2, 1, 0]) {
      await page.locator('#features').evaluate((track, step) => {
        const distance = track.clientHeight - track.firstElementChild.clientHeight;
        const start = window.scrollY + track.getBoundingClientRect().top - 60;
        window.scrollTo({ top: start + distance * (step + 0.5) / 4, behavior: 'instant' });
      }, step);
      await expect(active).toHaveAttribute('aria-label', titles[step]);
      await expect(story.locator('.passage').nth(step)).toBeVisible();
      await expect(story.locator('.feature-nav')).toBeInViewport();
      const rect = await phone.boundingBox();
      initial ??= rect;
      expect(Math.abs(rect.y - initial.y)).toBeLessThan(1);
      expect(Math.abs(rect.x + rect.width / 2 - width / 2)).toBeLessThan(1);
    }
    await expect(phone.locator('div > div:empty')).toHaveCount(1);
    await story.getByRole('button', { name: '공항 혼잡도' }).click();
    await expect(active).toHaveAttribute('aria-label', '공항 혼잡도');
    await expect(story.locator('.pill-fill')).toHaveCSS('animation-play-state', 'paused');
    await story.getByRole('button', { name: '자동 재생' }).click();
    await expect(story.locator('.pill-fill')).toHaveCSS('animation-play-state', 'running');
    await expect(page.getByRole('button', { name: '이전 배너' })).toBeDisabled();
  });
}

test('small screens with reduced motion support manual feature selection', async ({page}) => {
  await page.setViewportSize({width: 320, height: 568});
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto('/');
  await page.getByRole('link', {name: '산들 시작하기'}).click();
  const story = page.locator('#phone-story');
  await expect(story.locator('.pill-fill')).toHaveCSS('animation-play-state', 'paused');
  await story.getByRole('button', {name: '주차 안내'}).click();
  await expect(story.getByRole('heading')).toHaveText('빈자리부터 주차 요금까지');
  await expect(story.getByRole('button', {name: '자동 재생'})).toBeInViewport();
  await expect(story.locator('.feature-nav')).toBeInViewport({ratio: 1});
  await page.getByRole('button', {name: '다음 배너'}).click();
  await expect(page.getByRole('button', {name: '이전 배너'})).toBeEnabled();
  await expect(story.getByRole('heading')).toHaveText('빈자리부터 주차 요금까지');
});
