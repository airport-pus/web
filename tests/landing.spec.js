import { test, expect } from '@playwright/test';

for (const width of [390, 1440]) {
  test(`the header, notices, phone, download section and links work at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto('/');
    await expect(page.locator('.top')).toHaveCSS('height', '60px');
    await expect(page.getByRole('link', { name: '산들 홈' })).toBeVisible();
    const menu = page.getByRole('navigation', { name: '주요 메뉴' });
    const toast = page.locator('#ai-toast');
    const downloadNotice = '산들 앱은 출시 준비 중이에요.';
    await menu.getByRole('button', { name: '앱 다운로드' }).click();
    await expect(toast).toHaveText(downloadNotice);
    await expect(toast).toBeVisible();
    await menu.getByRole('button', { name: 'MCP' }).click();
    await expect(toast).toHaveText('MCP 연결 기능을 준비하고 있어요. 공개 시 연결 방법을 안내할게요.');

    const hero = page.locator('.opening');
    await expect(hero.getByRole('heading', { level: 1 })).toHaveText('나만의 든든한 공항 비서');
    await expect(hero.locator('.tagline')).toHaveText('공항 정보도, 여행 일정도 산들과 채팅으로');
    await expect(hero.getByRole('group', { name: '출발 알림 미리 보기' })).toBeVisible();
    await expect(page.locator('main video')).toHaveCount(0);
    await hero.getByRole('link', { name: '산들 시작하기' }).click();
    await expect(page).toHaveURL(/#features$/);
    await expect(hero.locator('.phone-stage#features')).toBeInViewport();

    const download = page.locator('main > #overview + section#download');
    await expect(download.getByRole('heading', { level: 2 })).toBeVisible();
    await download.locator('button.app-download').click();
    await expect(toast).toHaveText(downloadNotice);
    await expect(toast).toBeVisible();
    await expect(page.getByRole('contentinfo').getByRole('link')).toHaveText(['개인정보 처리방침', '서비스 이용약관']);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test.describe('before hydration', () => {
  test.use({ javaScriptEnabled: false });
  test('the server sends the styled hero and preview without the map or closing banner', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('나만의 든든한 공항 비서');
    await expect(page.locator('.top')).toHaveCSS('height', '60px');
    await expect(page.locator('.opening .phone-stage#features')).toBeVisible();
    await expect(page.locator('.flight-story, .route-map, .closing')).toHaveCount(0);
    expect(await page.locator('style[data-styled]').count()).toBeGreaterThan(0);
  });
});

for (const width of [390, 1440]) {
  test(`hero wheel stays native without queued page movement at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 780 : 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await expect(page.locator('.phone-stage')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const origin = await page.evaluate(() => {
      window.__scriptScrolls = 0;
      const original = window.scrollTo;
      window.scrollTo = (...args) => { window.__scriptScrolls++; return original.apply(window, args); };
      return scrollY;
    });
    const step = await page.evaluate(() => Math.min(240, document.documentElement.scrollHeight - innerHeight - scrollY));
    expect(step).toBeGreaterThan(0);
    await page.mouse.move(width / 2, 400);
    await page.mouse.wheel(0, step);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(origin + step, 0);
    await page.waitForTimeout(350);
    expect(await page.evaluate(() => scrollY)).toBeCloseTo(origin + step, 0);
    await page.mouse.wheel(0, -step);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(origin, 0);
    await page.waitForTimeout(350);
    expect(await page.evaluate(() => scrollY)).toBeCloseTo(origin, 0);
    expect(await page.evaluate(() => window.__scriptScrolls)).toBe(0);
  });
}

test('reduced-motion users keep native wheel scrolling', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.phone-stage')).toBeVisible();
  const end = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  expect(end).toBeGreaterThan(0);
  await page.mouse.move(400, 400);
  await page.mouse.wheel(0, 100000);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(end, 0);
  await expect(page.getByRole('contentinfo')).toBeInViewport();
});
