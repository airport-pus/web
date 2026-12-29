import { test, expect } from '@playwright/test';

for (const [width, height] of [[1440, 900], [390, 844]]) {
  test(`airport film plays independently of scrolling at ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height});
    await page.emulateMedia({reducedMotion: 'no-preference'});
    await page.goto('/');
    const film = page.locator('.airport-film');
    const video = film.locator('video');
    const control = film.locator('button');
    await expect(page.locator('.scene, .scroll-cue')).toHaveCount(0);
    await expect(page.locator('.greeting .companion')).toHaveAttribute('data-live', '');
    await expect(video).toHaveAttribute('poster', /airport\.png$/);
    await expect(video).toHaveJSProperty('muted', true);
    await expect(video).toHaveJSProperty('playsInline', true);
    await expect(video).toHaveJSProperty('loop', true);
    await expect(control).toHaveAccessibleName('소개 영상 일시 정지');
    await expect(video).toHaveJSProperty('videoWidth', 1920);
    await expect.poll(() => video.evaluate(el => el.currentTime)).toBeGreaterThan(.1);
    const box = await film.boundingBox();
    const banner = await page.locator('.airport-film + #feedback').boundingBox();
    const next = await page.locator('#features').boundingBox();
    expect(box.x*2+box.width).toBeCloseTo(width, 0);
    expect(box.width).toBe(width === 1440 ? 780 : width);
    expect(box.height).toBeCloseTo(box.width * 9 / 16, 1);
    expect(banner.y-box.y-box.height).toBeCloseTo(width === 1440 ? 24 : 16, 1);
    expect(banner.x).toBeCloseTo(box.x, 1);
    expect(banner.width).toBeCloseTo(box.width, 1);
    expect(banner.height).toBeLessThanOrEqual(width === 1440 ? 120 : 105);
    expect(next.y).toBeGreaterThan(banner.y+banner.height);
    expect(next.y-banner.y-banner.height).toBeLessThan(120);

    // Seek near the end and check that the loop really restarts.
    await video.evaluate(el => { el.currentTime = el.duration - .35; });
    await expect.poll(() => video.evaluate(el => el.currentTime)).toBeLessThan(2);
    const leave = () => page.locator('#updates').evaluate(el => el.scrollIntoView({behavior:'instant'}));
    const enter = () => film.evaluate(el => el.scrollIntoView({block:'center', behavior:'instant'}));
    await leave();
    await expect(video).toHaveJSProperty('paused', true);
    await enter();
    await expect(control).toHaveAccessibleName('소개 영상 일시 정지');
    await control.click();
    await expect(video).toHaveJSProperty('paused', true);
    const stopped = await video.evaluate(el => el.currentTime);
    await leave();
    await enter();
    await expect(control).toHaveAccessibleName('소개 영상 재생');
    await expect(video).toHaveJSProperty('currentTime', stopped);
    await control.press('Enter');
    await expect(video).toHaveJSProperty('paused', false);
    await page.getByRole('link',{name:'산들 시작하기'}).click();
    await expect(page.locator('#features')).toBeInViewport();
  });
}

test('the film has a single feedback banner without navigation', async ({ page }) => {
  await page.goto('/');
  const banner = page.locator('.airport-film + #feedback');
  await expect(banner).toHaveCount(1);
  await expect(page.locator('.opening button:not(dialog button, .film-toggle)')).toHaveCount(1);
  await expect(banner).toContainText('불편한 점이나 필요한 기능을 알려주세요');
  await expect(banner.locator('.mascot')).toHaveCount(1);
  for (const width of [320, 390, 500, 768, 860, 1440]) {
    await page.setViewportSize({width, height: 720});
    const title = await banner.locator('strong').boundingBox();
    const art = await banner.locator('.mascot').boundingBox();
    const bounds = await banner.boundingBox();
    expect(art.y).toBeGreaterThan(bounds.y + 8);
    expect(art.y + art.height).toBeLessThan(bounds.y + bounds.height - 8);
    expect(title.x + title.width).toBeLessThan(art.x);
    expect(title.height).toBeLessThan(width >= 860 ? 34 : 54);
    expect((await banner.boundingBox()).width).toBe((await page.locator('video').boundingBox()).width);
  }
});

test('feedback can open a mail draft with a rating, a report or both', async ({ page }) => {
  await page.goto('/#feedback');
  const banner = page.getByRole('button', { name: /의견 남기기/ });
  await expect(banner.locator('.mascot image')).toHaveAttribute('href', /\/brand\/cast\.png$/);
  await banner.click();
  const dialog = page.getByRole('dialog', { name: '산들 팀에 의견 남기기' });
  const mail = dialog.locator('.feedback-send');
  await expect(mail).not.toHaveAttribute('href');
  const star = dialog.getByRole('button', { name: '4점' });
  await star.click();
  const draft = async () => new URL(await mail.getAttribute('href'));
  expect((await draft()).pathname).toBe('contact@sandeul.app');
  expect((await draft()).searchParams.get('body')).toContain('4/5점');
  const issue = '여행방에서 & 버튼을 누르면\n#오류가 나요.';
  await dialog.getByRole('textbox').fill(issue);
  expect((await draft()).searchParams.get('body')).toContain(issue);
  await star.click();
  expect((await draft()).searchParams.get('body')).toBe(issue);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(banner).toBeFocused();
});

test('reduced motion keeps the poster visible until play is requested', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  const video = page.locator('.airport-film video');
  await expect(video).toHaveJSProperty('paused', true);
  await expect(video).toHaveJSProperty('currentTime', 0);
  await page.getByRole('button',{name:'소개 영상 재생'}).click();
  await expect.poll(() => video.evaluate(el => el.currentTime)).toBeGreaterThan(0);
});
