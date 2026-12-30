import { test, expect } from '@playwright/test';

test('the optional English logo loads the header wordmark', async ({ page }) => {
  await page.goto('/?logo=en');
  const logo = page.locator('.signature img');
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('src', /\/brand\/wordmark\.svg$/);
  await expect.poll(() => logo.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
});

test('four travel images stay paired with their captions inside the landing grid', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 844 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#phone-story, .feature-nav, .journey-phone, .journey-rail')).toHaveCount(0);
  const layout = page.locator('.opening + .travel-features');
  const grid = layout.locator('.travel-grid');
  const stories = grid.locator('article.travel-feature');
  await expect(stories).toHaveCount(4);
  expect(await stories.evaluateAll(nodes => nodes.map(node => node.dataset.feature)))
    .toEqual(['flight', 'airport', 'plan', 'memories']);
  await expect(layout.locator('.travel-label, .travel-subtitle')).toHaveCount(0);
  await expect(stories.locator('h3')).toHaveText([/항공편/, /공항/, /일정/, /비행/]);
  await expect(stories.locator('p')).toHaveText([/탑승구/, /보안검색.*주차장/, /여행방/, /영상/]);
  for (const story of await stories.all()) {
    const image = story.locator('.travel-visual img');
    await image.scrollIntoViewIfNeeded();
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate(el => el.naturalWidth)).toBeGreaterThan(0);
  }
  const footer = page.getByRole('contentinfo');
  await expect(page.locator('main > .travel-features + .updates + .closing:last-child')).toBeVisible();
  const closing = page.locator('.closing').getByRole('link', { name: '산들 시작하기' });
  await expect(closing).toHaveAttribute('href', '#features');
  await expect(page.locator('main + footer')).toBeVisible();
  await expect(page.getByRole('link', { name: '처음으로 돌아가기' })).toHaveCount(0);
  await expect(footer).toHaveCSS('background-color', 'rgb(255, 255, 255)');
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

  for (const width of [1920, 1440, 1280, 1024, 860, 859, 768, 761, 760, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await footer.boundingBox()).width).toBe(width);
    expect(await footer.evaluate(el => el.scrollWidth)).toBe(width);
    const content = await page.locator('.updates details').first().boundingBox();
    const [mark, links, info] = await footer.locator('.footer-inner > *').evaluateAll(nodes =>
      nodes.map(node => node.getBoundingClientRect()));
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
    const cta = await page.locator('.closing p').boundingBox();
    expect(cta.x).toBeCloseTo(content.x,1);
    const button = await closing.boundingBox();
    if (width < 860) expect(button.x).toBeCloseTo(cta.x,1);
    else expect(button.x + button.width).toBeCloseTo(content.x + content.width,1);
    expect(info.height).toBeLessThan(24);
    const logo = await page.getByRole('link', { name: '산들 홈' }).boundingBox();
    const menu = await page.getByRole('navigation', { name: '주요 메뉴' }).boundingBox();
    const mcp = await page.getByRole('button', { name: 'MCP', exact: true }).boundingBox();
    const download = await page.getByRole('button', { name: '앱 다운로드', exact: true }).boundingBox();
    const bounds = await grid.boundingBox();
    const gutter = Math.max(20, width * 0.05, (width - 1120) / 2);
    expect(logo.x).toBeCloseTo(gutter, 0);
    expect(menu.x + menu.width).toBeCloseTo(width - gutter, 0);
    expect(menu.x - logo.x - logo.width).toBeGreaterThanOrEqual(8);
    const menuGap = width <= 400 ? 16 : width <= 800 ? 20 : 28;
    expect(download.x - mcp.x - mcp.width).toBeCloseTo(menuGap, 0);
    expect(download.x + download.width).toBeCloseTo(width - gutter, 0);
    expect(menu.x + menu.width).toBeLessThanOrEqual(width - 20);
    expect(bounds.x).toBeCloseTo(content.x, 1);
    expect(bounds.width).toBeCloseTo(content.width, 1);
    const visible = stories.filter({ visible: true });
    await expect(visible).toHaveCount(width >= 860 ? 4 : 1);
    const pairs = await visible.evaluateAll(nodes => nodes.map(node => ({
      rect: node.getBoundingClientRect(),
      media: node.querySelector('.travel-visual').getBoundingClientRect(),
      title: node.querySelector('h3').getBoundingClientRect(),
      copy: node.querySelector('p').getBoundingClientRect(),
      overflow: node.scrollWidth - node.clientWidth,
    })));
    for (const { rect, media, title, copy, overflow } of pairs) {
      expect(overflow).toBeLessThanOrEqual(1);
      expect(rect.left).toBeGreaterThanOrEqual(bounds.x - 1);
      expect(rect.right).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
      expect(media.height).toBeGreaterThan(0);
      expect(media.bottom).toBeLessThanOrEqual(title.top);
      expect(title.bottom).toBeLessThanOrEqual(copy.top);
      expect(title.left).toBeCloseTo(media.left, 0);
      expect(copy.left).toBeCloseTo(title.left, 0);
    }
    if (width >= 860) {
      const [first, second, third, fourth] = pairs.map(pair => pair.rect);
      expect(bounds.width).toBeCloseTo(780, 0);
      expect(first.left).toBeCloseTo(bounds.x, 1);
      expect(second.right).toBeCloseTo(bounds.x + bounds.width, 1);
      expect(second.left - first.right).toBeCloseTo(24, 0);
      expect(second.top).toBeCloseTo(first.top, 1);
      expect(third.top).toBeGreaterThan(Math.max(first.bottom, second.bottom));
      expect(fourth.top).toBeCloseTo(third.top, 1);
      expect(third.left).toBeCloseTo(first.left, 1);
      expect(fourth.left).toBeCloseTo(second.left, 1);
      await expect(layout.locator('.travel-controls')).toBeHidden();
    } else {
      await expect(layout.locator('.travel-controls')).toBeVisible();
    }
    const phone = await page.locator('.phone-stage').boundingBox();
    expect(bounds.y).toBeGreaterThan(phone.y + phone.height);
  }
  await page.locator('.opening').getByRole('link', { name: '산들 시작하기' }).click();
  await expect(page.locator('#features')).toBeInViewport();
  await expect(stories.first()).toBeInViewport();
  await closing.click();
  await expect(page.locator('#features')).toBeInViewport();
});

test('mobile controls switch the image and caption together', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#features');
  const active = page.locator('.travel-grid .travel-feature:visible');
  const controls = page.locator('.travel-controls');
  const next = controls.getByRole('button', { name: '다음 기능' });
  const previous = controls.getByRole('button', { name: '이전 기능' });
  await expect(active).toHaveAttribute('data-feature', 'flight');
  for (const name of ['airport', 'plan', 'memories']) {
    await next.click();
    await expect(active).toHaveAttribute('data-feature', name);
    await expect(active.locator('h3')).toBeVisible();
    const image = active.locator('.travel-visual img');
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate(el => el.naturalWidth)).toBeGreaterThan(0);
  }
  await previous.click();
  await expect(active).toHaveAttribute('data-feature', 'plan');
  const picture = await active.locator('.travel-visual').boundingBox();
  const y = picture.y + picture.height / 2;
  await page.mouse.move(picture.x + picture.width * .8, y);
  await page.mouse.down();
  await page.mouse.move(picture.x + picture.width * .2, y, { steps: 6 });
  await page.mouse.up();
  await expect(active).toHaveAttribute('data-feature', 'memories');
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

test('updates start with the latest entry open and expand independently', async ({ page }) => {
  await page.goto('/#updates');
  await page.evaluate(() => document.fonts.ready);
  const news = page.getByRole('region', {name: '산들 업데이트 내역'});
  await expect(news.getByRole('heading')).toHaveCSS('color', 'rgb(25, 25, 25)');
  await expect(news.getByRole('heading')).toHaveCSS('text-align', 'center');
  const items = news.locator('details');
  const first = items.first();
  const second = items.nth(1);
  await expect(news.locator('details[open]')).toHaveCount(1);
  await expect(first.locator('p')).toBeVisible();
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({width, height: 844});
    const title = await news.getByRole('heading').boundingBox();
    const entry = await first.boundingBox();
    expect(title.y + title.height).toBeLessThan(entry.y);
    expect(entry.width).toBeCloseTo(title.width, 0);
    expect(entry.x).toBeGreaterThanOrEqual(0);
    expect(entry.x + entry.width).toBeLessThanOrEqual(width);
    await expect(first.locator('time')).toBeVisible();
  }
  await second.locator('summary').click();
  await expect(second.locator('p')).toBeVisible();
  await expect(second.locator('time')).toBeVisible();
  await expect(first.locator('p')).toBeVisible();
  await first.locator('summary').press('Enter');
  await expect(first.locator('p')).toBeHidden();
  await expect(second.locator('p')).toBeVisible();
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

test('direct links still open individual travel previews', async ({page})=>{
  await page.setViewportSize({width:320,height:844});
  await page.goto('/#parking');
  const airport=page.locator('#parking');
  await airport.getByRole('button',{name:'국내선은?'}).click();
  await expect(airport).toContainText('약 5분');
  await airport.getByRole('button',{name:'주차장은?'}).click();
  await expect(airport).toContainText('48자리');
  await airport.getByRole('button',{name:'보안검색은?'}).click();
  await expect(airport).toContainText('약 5분');
  await page.goto('/#alarm');
  const alarm=page.locator('#alarm');
  await expect(alarm).toContainText('14:10');
  await alarm.getByRole('button',{name:'30분 전'}).click();
  await expect(alarm).toContainText('14:40');
  await page.goto('/#memories');
  const flight=page.locator('#memories');
  await flight.getByRole('button',{name:'비행 경로 재생'}).click();
  await expect.poll(async()=>Number(await flight.getByRole('slider').inputValue())).toBeGreaterThan(4);
  await flight.getByRole('button',{name:'비행 경로 일시 정지'}).click();
  await flight.getByRole('slider').press('End');
  await expect(flight.getByRole('button',{name:'비행 경로 다시 재생'})).toBeVisible();
  await page.goto('/#features');
  await expect(page.locator('.travel-grid .travel-feature:visible')).toHaveCount(1);
  await expect(page.locator('.travel-grid .travel-feature:visible .travel-visual img')).toBeVisible();
  await expect(page.getByRole('slider')).toHaveCount(0);
});
