import { test, expect } from '@playwright/test';

test('the optional English logo loads the header wordmark', async ({ page }) => {
  await page.goto('/?logo=en');
  const logo = page.locator('.signature img');
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('src', /\/brand\/wordmark\.svg$/);
  await expect.poll(() => logo.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
});

test('six feature cards follow the original phone preview in one row', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const preview = page.locator('.opening .phone-stage#features');
  await expect(page.locator('.introPage')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(preview).toBeVisible();
  const intro = page.locator('.opening + .trip-intro#overview');
  await expect(intro.locator('h2')).toHaveText('출발 준비부터 여행 기록까지, 산들 하나로');
  await expect(intro.locator('h2 .mascot.luggage .sunglasses')).toBeVisible();
  const summary = intro.locator('h2 + .trip-summary');
  await expect(summary).toContainText('공항 상황은 채팅으로 물어보고,');
  const cards = intro.locator('ul').first().locator(':scope > li');
  await expect(cards).toHaveCount(6);
  await expect(cards.locator('.feature-preview[aria-hidden="true"]')).toHaveCount(6);
  await expect(cards.locator('h3')).toHaveText(Array(6).fill(/\S/));
  await expect(cards.locator('h3 + p')).toHaveText(Array(6).fill(/\S/));
  await expect(intro.locator('a')).toHaveCount(0);
  await expect(intro.locator('button')).toHaveCount(0);
  await expect(page.locator('.journey')).toHaveCount(0);
  await expect(page.locator('.flight-story, #flight-title, .route-map, .route-replay, .closing')).toHaveCount(0);
  await expect(page.locator('.travel-grid, .travel-feature, #travel-chat, .updates')).toHaveCount(0);
  await expect(page.getByRole('slider')).toHaveCount(0);
  await expect(page.locator('#plan')).toBeHidden();
  await expect(page.getByRole('button', { name: '내 여행방 열기' })).toBeHidden();
  const footer = page.getByRole('contentinfo');
  const start = page.getByRole('link', { name: '산들 시작하기' });
  await expect(start).toHaveCount(1);
  await expect(start).toHaveAttribute('href', '#features');
  await expect(page.locator('main + footer')).toBeVisible();
  await expect(page.getByRole('link', { name: '처음으로 돌아가기' })).toHaveCount(0);
  await expect(footer).toHaveCSS('background-color', 'rgb(243, 244, 246)');
  await expect(footer).not.toContainText('운항 정보 출처');
  await expect(footer.locator('a[href*="data.go.kr"]')).toHaveCount(0);
  const footerLogo = footer.getByRole('img', { name: 'Sandeul' });
  await expect(footerLogo).toHaveAttribute('src', /\/brand\/wordmark\.svg$/);
  await expect(footerLogo).toHaveCSS('filter', 'none');
  await expect(footerLogo).toHaveCSS('opacity', '1');
  const icon = footer.locator('.brand-icon');
  await expect(icon).toHaveAttribute('src', /\/brand\/morning-180\.png$/);
  await expect(icon).toHaveCSS('filter', 'none');
  await expect(page.locator('header.top .brand-icon')).toHaveCSS('filter', 'none');
  const policies = footer.getByRole('navigation', { name: '약관 및 정책' });
  await expect(policies.getByRole('link')).toHaveText(['개인정보 처리방침', '서비스 이용약관']);
  await expect(policies.locator('strong')).toHaveText('개인정보 처리방침');
  await expect(footer.locator('a[href^="mailto:"]')).toHaveCount(0);
  await expect(footer).not.toContainText(/이메일|contact@|데이터 안내|GitHub/);
  await expect(footer).toContainText('© 2026 Sandeul. All rights reserved.');

  for (const width of [1920, 1440, 1280, 1024, 860, 859, 840, 839, 768, 761, 760, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const row = await cards.evaluateAll(items => items.map(item => item.getBoundingClientRect().toJSON()));
    expect(new Set(row.map(item => item.top)).size, `Overview rows at ${width}px`).toBe(1);
    expect(row.every((item, i) => !i || item.left > row[i - 1].right)).toBe(true);
    expect(row[0].width).toBeLessThanOrEqual(width);
    const heading = await intro.locator('h2').boundingBox();
    expect(heading.x + heading.width / 2).toBeCloseTo(width / 2, 0);
    const phone = await preview.boundingBox();
    expect(heading.y - phone.y - phone.height).toBeGreaterThan(74);
    const description = await summary.boundingBox();
    expect(description.y).toBeGreaterThan(heading.y + heading.height);
    expect(row[0].top).toBeGreaterThan(description.y + description.height);
    const lines = await summary.evaluate(el => Math.round(el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)));
    expect(lines, `Subtitle at ${width}px`).toBe(width <= 520 ? 2 : 1);
    expect((await footer.boundingBox()).width).toBe(width);
    expect(await footer.evaluate(el => el.scrollWidth)).toBe(width);
    const content = await footer.locator('.footer-inner').boundingBox();
    expect(content.width).toBeCloseTo(width >= 860 ? 780 : Math.min(500, width) - 40, 0);
    expect(content.x + content.width / 2).toBeCloseTo(width / 2, 0);
    expect((await footer.boundingBox()).y).toBeGreaterThan(row[0].bottom);
    const [mark, links, info] = await footer.locator('.footer-inner > *').evaluateAll(nodes =>
      nodes.map(node => node.getBoundingClientRect().toJSON()));
    expect(mark.right).toBeLessThan(links.left);
    expect(mark.y + mark.height / 2).toBeCloseTo(links.y + links.height / 2, 1);
    expect(links.height).toBe(44);
    expect((await icon.boundingBox()).x).toBeCloseTo(content.x, 1);
    if (width >= 860) {
      expect(links.right).toBeLessThan(info.left);
      expect(info.right).toBeCloseTo(content.x + content.width, 1);
      expect(info.y + info.height / 2).toBeCloseTo(mark.y + mark.height / 2, 1);
    } else {
      expect(links.right).toBeCloseTo(content.x + content.width, 1);
      expect(info.top).toBeGreaterThan(mark.bottom);
      expect(info.x).toBeCloseTo(mark.x, 1);
    }
    expect(info.height).toBeLessThan(24);
    const logo = await page.getByRole('link', { name: '산들 홈' }).boundingBox();
    const menu = await page.getByRole('navigation', { name: '주요 메뉴' }).boundingBox();
    const mcp = await page.getByRole('button', { name: 'MCP', exact: true }).boundingBox();
    const download = await page.getByRole('button', { name: '앱 다운로드', exact: true }).boundingBox();
    const gutter = Math.max(20, width * 0.05, (width - 1120) / 2);
    expect(logo.x).toBeCloseTo(gutter, 0);
    expect(menu.x + menu.width).toBeCloseTo(width - gutter, 0);
    expect(menu.x - logo.x - logo.width).toBeGreaterThanOrEqual(8);
    const menuGap = width <= 400 ? 16 : width <= 800 ? 20 : 28;
    expect(download.x - mcp.x - mcp.width).toBeCloseTo(menuGap, 0);
    expect(download.x + download.width).toBeCloseTo(width - gutter, 0);
    expect(menu.x + menu.width).toBeLessThanOrEqual(width - 20);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('arrow keys move through all cards without scrolling past either end', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#overview');
  const rail = page.locator('#feature-list');
  await rail.focus();
  await expect(rail).toBeFocused();
  const startY = await page.evaluate(() => window.scrollY);
  const cards = rail.locator(':scope > li');
  for (const key of ['ArrowRight', 'ArrowLeft']) {
    const indexes = key === 'ArrowRight' ? [1, 2, 3, 4, 5, 5] : [4, 3, 2, 1, 0, 0];
    for (const i of indexes) {
      await page.keyboard.press(key);
      await expect(cards.nth(i)).toBeInViewport({ ratio: 0.95 });
    }
  }
  expect(await page.evaluate(() => window.scrollY)).toBe(startY);
});

test('desktop mouse drags snap one card in either direction', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#overview');
  const rail = page.locator('#feature-list');
  const { y, height } = await rail.boundingBox();
  const startY = await page.evaluate(() => window.scrollY);
  const step = await rail.evaluate(el => el.children[1].offsetLeft - el.children[0].offsetLeft);
  for (const direction of [1, -1]) {
    await page.mouse.move(720, y + height / 2);
    await page.mouse.down();
    await page.mouse.move(720 - direction * 245, y + height / 2, { steps: 8 });
    await page.mouse.up();
    await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeCloseTo(direction > 0 ? step : 0, 0);
    expect(await page.evaluate(() => window.scrollY)).toBe(startY);
  }
});

test.describe('mobile feature gestures', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' });

  test('horizontal swipes keep the page still and leave autoplay paused', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Native touch input uses Chromium CDP');
    await page.clock.install();
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const rail = page.locator('#feature-list');
    await rail.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    const startY = await page.evaluate(() => window.scrollY);
    const { y, height } = await rail.boundingBox();
    const touch = await page.context().newCDPSession(page);
    const send = (type, x) => touch.send('Input.dispatchTouchEvent', {
      type, touchPoints: x == null ? [] : [{ x, y: y + height / 2 }],
    });
    const swipe = async (from, to) => {
      await send('touchStart', from);
      for (let i = 1; i <= 8; i++) {
        await send('touchMove', from + (to - from) * i / 8);
        await page.waitForTimeout(28); // Pace the gesture like a finger drag.
      }
      await send('touchEnd');
    };
    const cards = rail.locator(':scope > li');
    const firstX = (await cards.first().boundingBox()).x;
    const expectCard = async index => {
      await expect.poll(async () => (await cards.nth(index).boundingBox()).x).toBeCloseTo(firstX, 0);
      expect(await page.evaluate(() => window.scrollY)).toBe(startY);
    };

    await swipe(260, 58);
    await expectCard(1);
    await swipe(58, 260);
    await expectCard(0);
    await page.clock.fastForward(10000);
    await expectCard(0);
  });
});

test('cards auto-advance in view and pause while hovered', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.clock.install();
  await page.goto('/');
  const rail = page.locator('#feature-list');
  const cards = rail.locator(':scope > li');
  await expect(page.locator('#overview button')).toHaveCount(0);
  await expect(rail).not.toBeInViewport();
  await page.clock.fastForward(5000);
  await rail.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(cards.first()).toBeInViewport({ ratio: 0.95 });
  const firstX = (await cards.first().boundingBox()).x;
  const expectCard = index => expect.poll(async () => (await cards.nth(index).boundingBox()).x,
    { timeout: 6500 }).toBeCloseTo(firstX, 0);

  await page.clock.fastForward(5000);
  await expectCard(1);
  await rail.hover();
  await page.clock.fastForward(10000);
  await expectCard(1);
  await page.mouse.move(0, 0);
  await page.clock.fastForward(5000);
  await expectCard(2);
});

test('footer links open both policies and privacy links back to the trip room', async ({ page }) => {
  await page.goto('/#footer');
  const footer = page.getByRole('contentinfo');
  for (const [name, path] of [['개인정보 처리방침', '/privacy'], ['서비스 이용약관', '/terms']]) {
    await footer.getByRole('link', { name }).click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible();
  }
  await page.setViewportSize({ width: 360, height: 800 });
  await footer.getByRole('link', { name: '개인정보 처리방침' }).click();
  await expect(page).toHaveURL('/privacy');
  await page.getByRole('link', { name: '내 여행방 열기' }).click();
  await expect(page.locator('#plan')).toBeInViewport();
});

test('local chat saves destinations in order and exports the requested calendar reminder', async ({ page }) => {
  await page.goto('/#plan');
  const open = page.getByRole('button', { name:'내 여행방 열기' });
  await open.click();
  const room = page.getByRole('dialog');
  const send = async text => {
    await room.getByRole('textbox').fill(text);
    await room.getByRole('button', {name:'보내기'}).click();
  };
  await send('@규민 2035년 6월 15일 아침 8시엔 성산일출봉!');
  await send('2035년 6월 14일 오후 2시에 함덕해수욕장 가자');
  await send('함덕 가기 10분 전에 알려줘');
  await expect(room.getByRole('status')).toContainText('13:50');
  await expect(room).toContainText('@규민');
  await page.reload();
  await open.click();
  const rows = room.getByRole('listitem');
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toContainText('14:00함덕해수욕장10분 전 알림');
  await expect(rows.last()).toContainText('08:00성산일출봉');
  const file = decodeURIComponent(await room.getByRole('link').getAttribute('href'));
  expect(file).toContain('TRIGGER:-PT10M');
  expect(file.match(/BEGIN:VEVENT/g)).toHaveLength(2);
  await room.getByRole('button',{name:'함덕해수욕장 일정 삭제'}).click();
  await expect(rows).toHaveCount(1);
});
