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

    const download = page.locator('main + .landing-ending > #download');
    await expect(download.getByRole('heading', { level: 2 })).toBeVisible();
    await download.locator('button.app-download').click();
    await expect(toast).toHaveText(downloadNotice);
    await expect(toast).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });

  test(`scrolling reveals the download screen before the footer at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const button = page.locator('#download .app-download');
    const expectUnobstructed = async () => {
      await expect(button).toBeInViewport();
      await expect(button).toHaveCSS('opacity', '1');
      await expect.poll(() => button.evaluate(el => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(x + width / 2, y + height / 2));
      })).toBe(true);
    };

    const title = page.locator('#download-title');
    const footer = page.getByRole('contentinfo');
    await page.goto('/#download');
    await page.evaluate(() => document.fonts.ready);
    // The button enters view before smooth navigation reaches its target.
    const download = page.locator('#download');
    await expect.poll(async () => Math.abs((await download.boundingBox()).y)).toBeLessThan(1);
    await expectUnobstructed();
    await expect(title).toBeInViewport({ ratio: 1 });
    await expect(title).toHaveCSS('opacity', '1');
    await expect(footer.locator('.footer-inner')).not.toBeInViewport();
    await expect(page.locator('.ending-sky')).toBeInViewport();

    await page.mouse.wheel(0, 2000);
    await expect(footer.locator('.footer-legal')).toBeInViewport({ ratio: 1 });
    await expect(footer.locator('.ending-wordmark')).toBeInViewport({ ratio: 1 });
    await expect(footer.locator('.footer-logo')).toBeInViewport({ ratio: 1 });
    await expect(button).not.toBeInViewport();
    await expect(title).not.toBeInViewport();
    await page.mouse.wheel(0, -(await footer.boundingBox()).height);
    await expectUnobstructed();
  });
}

test('the footer highlight follows the pointer and fades on exit', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#footer');
  const mark = page.locator('.ending-wordmark');
  const highlight = () => mark.evaluate(el => {
    const layer = getComputedStyle(el, '::after');
    return { opacity: layer.opacity, transform: layer.transform };
  });
  await mark.hover({ position: { x: 60, y: 60 } });
  await expect.poll(async () => (await highlight()).opacity).toBe('1');
  const atLeft = (await highlight()).transform;
  await mark.hover({ position: { x: 240, y: 60 } });
  await expect.poll(async () => (await highlight()).transform).not.toBe(atLeft);
  await page.mouse.move(0, 0);
  await expect.poll(async () => (await highlight()).opacity).toBe('0');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await mark.hover();
  expect(await mark.evaluate(el => getComputedStyle(el, '::after').content)).toBe('none');
});

test('privacy and updates use the same grid as the service overview', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const privacy = page.getByRole('region', { name: 'Privacy at Sandeul' });
  await expect(page.locator('#faq, a[href="#faq"]')).toHaveCount(0);
  const updates = page.getByRole('region', { name: 'Sandeul updates' });
  for (const section of [privacy, updates]) {
    await expect(section).toHaveAttribute('lang', 'en');
    await expect(section).not.toContainText(/[가-힣]/);
  }
  await expect(privacy).toContainText('saves your itinerary only in this browser');
  await expect(privacy).toContainText('without sending your messages to a server');
  const overview = page.locator('#overview');
  for (const selector of ['h2', '.overview-description', 'h3', 'article p']) {
    const source = overview.locator(selector).first();
    const target = privacy.locator(selector === 'article p' ? '.privacy-cards p' : selector).first();
    await expect(target).toHaveCSS('font-family', await source.evaluate(el => getComputedStyle(el).fontFamily));
  }
  const cards = privacy.locator('.privacy-cards a');
  await expect(cards).toHaveCount(3);
  await expect(cards.nth(0)).toHaveAttribute('href', '#plan');
  await expect(cards.nth(1)).toHaveAttribute('href', '/privacy');
  await expect(cards.nth(2)).toHaveAttribute('href', '/privacy#delete');
  for (const width of [1440, 1024, 961, 960, 768, 760, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    const grid = await page.locator('#overview').boundingBox();
    for (const section of [privacy.locator('.info-layout'), updates]) {
      const rect = await section.boundingBox();
      expect(rect.x).toBeCloseTo(grid.x, 0);
      expect(rect.width).toBeCloseTo(grid.width, 0);
      expect(await section.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    }
    for (const selector of ['h2', '.overview-description', '.privacy-actions a:first-child']) {
      const element = privacy.locator(selector);
      await expect(element).toHaveCSS('text-align', 'left');
      expect((await element.boundingBox()).x).toBeCloseTo(grid.x, 0);
    }
    const first = await cards.first().boundingBox();
    const last = await cards.last().boundingBox();
    expect(first.x).toBeCloseTo(grid.x, 0);
    expect(last.x + last.width).toBeCloseTo(grid.x + grid.width, 0);
    if (width > 760) {
      const titles = await cards.locator('h3').evaluateAll(nodes => nodes.map(el => el.getBoundingClientRect().y));
      expect(Math.max(...titles) - Math.min(...titles)).toBeLessThan(1);
      expect((await cards.first().locator('h3').boundingBox()).x)
        .toBeCloseTo((await overview.locator('.service-airport h3').boundingBox()).x, 0);
    } else {
      expect(first.width).toBeCloseTo(grid.width, 0);
    }
    const label = await updates.locator('summary span').first().boundingBox();
    const toggle = await updates.locator('summary svg').first().boundingBox();
    expect(label.x).toBeCloseTo(grid.x, 0);
    expect(toggle.x + toggle.width).toBeCloseTo(grid.x + grid.width, 0);
  }
  await privacy.getByRole('link', { name: 'Updates' }).click();
  await expect(page).toHaveURL(/#updates$/);
  await cards.first().click();
  await expect(page.locator('#plan .open-room')).toBeVisible();
  await cards.last().click();
  await expect(page.locator('#delete')).toBeInViewport();
  await page.goBack();
  await expect(privacy).toBeVisible();
  await privacy.getByRole('link', { name: 'Privacy policy' }).click();
  await expect(page).toHaveURL('/privacy');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('개인정보 처리방침');
});

test('updates show the newest entry first and support keyboard and touch layouts', async ({ page }) => {
  await page.goto('/#updates');
  const section = page.getByRole('region', { name: 'Sandeul updates' });
  const summaries = section.locator('summary');
  const bodies = section.locator('details p');
  const dates = await summaries.locator('time').evaluateAll(nodes => nodes.map(el => el.dateTime));
  expect(dates.length).toBeGreaterThanOrEqual(3);
  expect(dates).toEqual([...dates].sort().reverse());
  await expect(section.locator('details[open]')).toHaveCount(1);
  await expect(bodies.first()).toBeVisible();
  await expect(section.locator('h2')).toHaveCSS('font-family', /Source Serif 4/);
  await expect(summaries.first().locator('span')).toHaveCSS('font-family', /Source Serif 4/);
  await expect(bodies.first()).toHaveCSS('font-family', /Inter/);
  await summaries.nth(1).press('Enter');
  await expect(bodies.first()).toBeHidden();
  await expect(bodies.nth(1)).toBeVisible();
  await summaries.nth(1).press('Space');
  await expect(section.locator('details[open]')).toHaveCount(0);
  await page.setViewportSize({ width: 320, height: 740 });
  for (let i = 0; i < dates.length; i++) {
    await summaries.nth(i).click();
    await expect(bodies.nth(i)).toBeVisible();
    await expect(section.locator('details[open]')).toHaveCount(1);
    expect(await section.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await section.locator('details:has(a[href="#features"]) summary').click();
  await section.getByRole('link', { name: 'phone preview' }).click();
  await expect(page.locator('#features')).toBeInViewport();
  await section.locator('details:has(a[href="#plan"]) summary').click();
  await section.getByRole('link', { name: 'web planner' }).click();
  await expect(page.locator('#plan .open-room')).toBeVisible();
});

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
