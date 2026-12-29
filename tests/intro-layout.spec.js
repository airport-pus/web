import { test, expect } from '@playwright/test';

test('the optional English logo loads the header wordmark', async ({ page }) => {
  await page.goto('/?logo=en');
  const logo = page.locator('.signature img');
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('src', /\/brand\/wordmark\.svg$/);
  await expect.poll(() => logo.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
});

test('the header spans a wider grid and the intro leads to four vertically stacked travel previews', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#phone-story, .feature-nav')).toHaveCount(0);
  await expect(page.locator('.opening + .services #features')).toHaveText('산들과 함께하는 여행');
  await expect(page.locator('.services [role=tablist]')).toHaveCount(0);
  const shadows = await page.locator('.travel-stack article').evaluateAll(cards => cards.map(card => getComputedStyle(card).boxShadow));
  expect(shadows).toEqual(['none','none','none','none']);
  await expect(page.locator('.services article h3')).toHaveText(['지금 공항은 어때?', '출발 1시간 전에 알려줘', '채팅으로 채우는 일정표', '날아온 길을 영상으로']);
  await expect(page.locator('.services :is(video,canvas), .tips')).toHaveCount(0);
  const footer = page.getByRole('contentinfo');
  await expect(page.locator('main > .updates:last-child')).toBeVisible();
  await expect(page.locator('main + footer')).toBeVisible();
  await expect(page.getByRole('link', { name: '처음으로 돌아가기' })).toHaveCount(0);
  await expect(footer).toHaveCSS('background-color', 'rgb(243, 244, 246)');
  await expect(footer).not.toContainText('운항 정보 출처');
  await expect(footer.locator('a[href*="data.go.kr"]')).toHaveCount(0);
  const footerLogo = footer.getByRole('img', { name: 'Sandeul' });
  await expect(footerLogo).toHaveAttribute('src', /\/brand\/wordmark\.svg$/);
  await expect(footerLogo).toHaveCSS('filter', 'grayscale(1)');
  await expect(footerLogo).toHaveCSS('opacity', '0.55');
  const icon = footer.locator('.brand-icon');
  await expect(icon).toHaveAttribute('src', /\/brand\/morning-180\.png$/);
  await expect(icon).toHaveCSS('filter', 'grayscale(1)');
  await expect(page.locator('header.top .brand-icon')).toHaveCSS('filter', 'none');
  const policies = footer.getByRole('navigation', { name: '약관 및 정책' });
  await expect(policies.getByRole('link')).toHaveText(['개인정보 처리방침', '서비스 이용약관']);
  await expect(policies.locator('strong')).toHaveText('개인정보 처리방침');
  await expect(footer.locator('a[href^="mailto:"]')).toHaveCount(0);
  await expect(footer).not.toContainText(/이메일|contact@|데이터 안내|GitHub/);
  await expect(footer).toContainText('© 2026 Sandeul. All rights reserved.');

  for (const width of [1920, 1440, 1280, 1024, 860, 768, 761, 760, 390, 360, 320]) {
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
    expect(links.right).toBeCloseTo(content.x + content.width, 1);
    expect(info.top).toBeGreaterThan(mark.bottom);
    expect(info.x).toBeCloseTo(mark.x, 1);
    expect(info.height).toBeLessThan(24);
    const logo = await page.getByRole('link', { name: '산들 홈' }).boundingBox();
    const menu = await page.getByRole('navigation', { name: '주요 메뉴' }).boundingBox();
    const mcp = await page.getByRole('button', { name: 'MCP', exact: true }).boundingBox();
    const download = await page.getByRole('button', { name: '앱 다운로드', exact: true }).boundingBox();
    const grid = await page.locator('.travel-stack').boundingBox();
    const gutter = Math.max(20, width * 0.05, (width - 1120) / 2);
    expect(logo.x).toBeCloseTo(gutter, 0);
    expect(menu.x + menu.width).toBeCloseTo(width - gutter, 0);
    expect(menu.x - logo.x - logo.width).toBeGreaterThanOrEqual(8);
    const menuGap = width <= 400 ? 16 : width <= 800 ? 20 : 28;
    expect(download.x - mcp.x - mcp.width).toBeCloseTo(menuGap, 0);
    expect(download.x + download.width).toBeCloseTo(width - gutter, 0);
    expect(menu.x + menu.width).toBeLessThanOrEqual(width - 20);
    expect(grid.width).toBeLessThanOrEqual(780);
    const cards = await page.locator('.services article').evaluateAll(nodes => nodes.map(node=>({
      rect: node.getBoundingClientRect(),
      copy: node.querySelector('.travel-intro').getBoundingClientRect(),
      media: node.querySelector('.travel-visual').getBoundingClientRect()
    })));
    cards.forEach(({rect,copy,media},i)=>{
      if(i) expect(rect.top).toBeGreaterThan(cards[i-1].rect.bottom);
      expect(rect.width).toBeCloseTo(grid.width,0);
      expect(media.height).toBeGreaterThanOrEqual(270);
      expect(media.right).toBeLessThanOrEqual(width);
      if(width<860) {
        expect(copy.bottom).toBeLessThan(media.top);
        expect(media.width).toBeCloseTo(rect.width-2,0);
      } else {
        if(i%2) expect(media.right).toBeLessThanOrEqual(copy.left);
        else expect(copy.right).toBeLessThanOrEqual(media.left);
        expect(media.height).toBeCloseTo(rect.height-2,0);
      }
    });
  }

  await page.getByRole('link', { name: '산들 시작하기' }).click();
  await expect(page.locator('#features')).toBeInViewport();
  await expect(page.locator('#parking')).toBeInViewport();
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
  await expect(news.getByRole('heading')).toHaveCSS('color', 'rgb(0, 0, 0)');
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

test('travel previews work directly in each card', async ({page})=>{
  await page.setViewportSize({width:320,height:844});
  await page.goto('/#features');
  const airport=page.locator('#parking');
  await airport.getByRole('button',{name:'국내선은?'}).click();
  await expect(airport).toContainText('약 5분');
  await airport.getByRole('button',{name:'주차장은?'}).click();
  await expect(airport).toContainText('48자리');
  await airport.getByRole('button',{name:'보안검색은?'}).click();
  await expect(airport).toContainText('약 5분');
  const alarm=page.locator('#alarm');
  await expect(alarm).toContainText('14:10');
  await alarm.getByRole('button',{name:'30분 전'}).click();
  await expect(alarm).toContainText('14:40');
  const flight=page.locator('#memories');
  await flight.getByRole('button',{name:'비행 경로 재생'}).click();
  await expect.poll(async()=>Number(await flight.getByRole('slider').inputValue())).toBeGreaterThan(4);
  await flight.getByRole('button',{name:'비행 경로 일시 정지'}).click();
  await flight.getByRole('slider').press('End');
  await expect(flight.getByRole('button',{name:'비행 경로 다시 재생'})).toBeVisible();
});
