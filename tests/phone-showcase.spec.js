import { test, expect } from '@playwright/test';

for (const width of [1440, 390]) {
  test(`the original phone replaces the video at ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height: 900});
    await page.emulateMedia({reducedMotion:'no-preference'});
    const videoRequests = [];
    page.on('request', request => {
      if (/\/brand\/airport\.(mp4|png)/.test(request.url())) videoRequests.push(request.url());
    });
    await page.goto('/');
    await expect(page.locator('.greeting .companion')).toHaveAttribute('data-live', '');
    await expect(page.locator('video, .film-toggle, .airport-film')).toHaveCount(0);
    const stage = page.locator('.opening .actions + .phone-stage');
    const frame = stage.locator(':scope > div');
    const screen = frame.locator(':scope > div');
    await expect(frame).toBeVisible();
    await expect(page.locator('.phone-pager, .phone-story, .phone-pin')).toHaveCount(0);
    await expect(page.locator('.opening button')).toHaveCount(1);
    await expect(screen).toHaveCSS('border', '8px solid rgb(21, 21, 22)');
    await expect(screen.getByRole('status')).toHaveAttribute('id', 'phone-alert');
    expect(await frame.evaluate(el=>getComputedStyle(el,'::before').width)).toBe('3px');
    await expect(stage.getByRole('button', {name:'알림 요청 미리 보기'})).toBeVisible();
    await expect(stage).toHaveCSS('background-image', 'none');
    await page.emulateMedia({reducedMotion:'reduce'});
    const box = await frame.boundingBox();
    expect(box.x + box.width / 2).toBeCloseTo(width / 2, 1);
    expect(box.height / box.width).toBeCloseTo(1230 / 600, 2);
    const actions = await page.locator('.opening .actions').boundingBox();
    expect(box.y - actions.y - actions.height).toBeCloseTo(width === 1440 ? 64 : 48, 1);
    await expect(page.locator('#feedback, .feedback-banner, .feedback-dialog')).toHaveCount(0);
    await expect(page.locator('.opening').getByText(/의견 남기기/)).toHaveCount(0);
    await expect(stage).toHaveAttribute('id', 'features');
    await page.locator('.opening').getByRole('link',{name:'산들 시작하기'}).click();
    await expect(stage).toBeInViewport();
    expect(videoRequests).toEqual([]);
  });
}

test.describe('departure reminder preview', () => {
  test.use({hasTouch: true});

  test('a tap shows the notification and the keyboard restores the request', async ({page}) => {
    await page.setViewportSize({width:390, height:844});
    await page.goto('/');
    const request = page.getByRole('button', {name:'알림 요청 미리 보기'});
    const notification = page.locator('.phone-stage').getByRole('status').locator('.phone-notification');
    await expect(request).toHaveAttribute('aria-controls', 'phone-alert');
    await expect(request).toContainText('출발 한 시간 전에 알려줘');
    await expect(notification).toBeHidden();
    await request.tap();
    const reset = page.getByRole('button', {name:'요청 문구로 돌아가기'});
    await expect(reset).toContainText('출발 알림 설정 완료');
    await expect(notification).toBeVisible();
    await expect(notification).toContainText('산들');
    await expect(notification).toContainText('지금');
    await expect(notification).toContainText('도쿄행 비행기 출발까지');
    await expect(notification).toContainText('한 시간 남았어요.');
    await expect(notification.locator('img')).toHaveAttribute('src', /\/brand\/morning-180\.png$/);
    await reset.press('Enter');
    await expect(notification).toBeHidden();
    await expect(request).toBeFocused();
    await page.keyboard.press('Space');
    await expect(notification).toBeVisible();
    await expect(reset).toBeFocused();
  });
});

test('the phone stays centered and both preview states fit the viewport', async ({page}) => {
  await page.goto('/');
  const request = page.locator('.phone-request');
  const screen = page.locator('.phone-stage > div > div');
  const notification = screen.getByRole('status').locator('.phone-notification');
  for (const width of [320, 360, 390, 430, 500, 768, 859, 860, 1440]) {
    await page.setViewportSize({width,height:844});
    const phone = await page.locator('.phone-stage > div').boundingBox();
    expect(phone.x).toBeGreaterThan(0);
    expect(phone.x + phone.width / 2).toBeCloseTo(width / 2, 1);
    expect(phone.height / phone.width).toBeCloseTo(1230 / 600, 2);
    const initial = await request.boundingBox();
    await request.click();
    await expect(notification).toBeVisible();
    const display = await screen.boundingBox();
    const alert = await notification.boundingBox();
    // Use rendered dimensions so the inset also scales with the mobile frame.
    const inset = display.width * .04;
    expect(alert.x + alert.width / 2).toBeCloseTo(display.x + display.width / 2, 0);
    expect(alert.x).toBeGreaterThan(display.x + inset);
    expect(alert.x + alert.width).toBeLessThan(display.x + display.width - inset);
    expect(alert.y).toBeGreaterThan(display.y + inset);
    expect(alert.y + alert.height).toBeLessThan(display.y + display.height / 2);
    for (const box of [initial, await request.boundingBox(), alert]) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await request.click();
    await expect(notification).toBeHidden();
  }
});

test('the mascot switches between the animation and its still on motion preference changes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const mascot = page.locator('.greeting .companion');
  await expect(mascot.locator('canvas')).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(mascot.locator('canvas')).toBeHidden();
  await expect(mascot.locator('.mascot')).toBeVisible();
  await expect(page.locator('.greeting')).toHaveCSS('translate', 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(mascot.locator('canvas')).toBeVisible();
  await expect(mascot.locator('.mascot')).toBeHidden();
});
