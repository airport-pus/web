import { test, expect } from '@playwright/test';

test('the optional English logo loads the header wordmark', async ({ page }) => {
  await page.goto('/?logo=en');
  const logo = page.locator('.signature img');
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('src', /\/brand\/wordmark\.svg$/);
  await expect.poll(() => logo.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
});

test('the static overview follows the original phone preview and retains the header and footer', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const preview = page.locator('.opening .phone-stage#features');
  await expect(page.locator('.introPage')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(preview).toBeVisible();
  const intro = page.locator('.opening + section#overview');
  const title = intro.getByRole('heading', { level: 2, name: 'Travel with Sandeul' });
  await expect(title).toBeVisible();
  await expect(title).toHaveCSS('text-align', 'left');
  const description = intro.locator('h2 + p');
  await expect(description).toHaveText('Check security wait times, set flight reminders and share your plans.');
  await expect(description).toHaveCSS('text-align', 'left');
  const cards = intro.locator('.service-grid');
  const panels = cards.locator(':scope > article');
  await expect(panels).toHaveCount(3);
  await expect(intro).toHaveAttribute('lang', 'en');
  await expect(panels.locator('h3')).toHaveText(['Sandeul AI', 'Airport info', 'Your trips']);
  await expect(panels.locator('h3').first()).toHaveCSS('font-family', /Source Serif 4/);
  await expect(panels.locator('p').first()).toHaveCSS('font-family', /Inter/);
  for (const font of ['"Source Serif 4"', 'Inter']) {
    const loaded = await page.evaluate(async family => (await document.fonts.load(`400 24px ${family}`)).length, font);
    expect(loaded).toBeGreaterThan(0);
  }
  await expect(panels.locator('h3 + p')).toHaveText([/\S/, /\S/, /\S/]);
  await expect(intro.locator('a, button, img, svg, #feature-list')).toHaveCount(0);
  await expect(page.locator('.journey')).toHaveCount(0);
  await expect(page.locator('.flight-story, #flight-title, .route-map, .route-replay, .closing')).toHaveCount(0);
  await expect(page.locator('.travel-grid, .travel-feature, #travel-chat')).toHaveCount(0);
  await expect(page.getByRole('slider')).toHaveCount(0);
  await expect(page.locator('#plan')).toBeHidden();
  await expect(page.getByRole('button', { name: '내 여행방 열기' })).toBeHidden();
  const footer = page.getByRole('contentinfo');
  const start = page.getByRole('link', { name: '산들 시작하기' });
  await expect(start).toHaveCount(1);
  await expect(start).toHaveAttribute('href', '#features');
  await expect(page.locator('main + .landing-ending > footer')).toBeVisible();
  await expect(page.getByRole('link', { name: '처음으로 돌아가기' })).toHaveCount(0);
  const ending = page.locator('#download');
  const downloadTitle = ending.getByRole('heading', { level: 2 });
  await expect(ending).toHaveAttribute('lang', 'en');
  await expect(downloadTitle).toHaveText('Take Sandeul');
  await expect(downloadTitle).toHaveCSS('font-family', await title.evaluate(el => getComputedStyle(el).fontFamily));
  const downloadButton = ending.getByRole('button', { name: 'Download the app' });
  await expect(downloadButton.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  const closingMark = page.getByRole('img', { name: 'I know your ETA', exact: true });
  await expect(closingMark).toHaveCSS('mask-image', /i-know-your-eta\.svg/);
  const privacyButton = page.locator('.privacy-actions a').first();
  await expect(downloadButton).toHaveCSS('font-family', await privacyButton.evaluate(el => getComputedStyle(el).fontFamily));
  await expect(downloadTitle).toHaveCSS('text-align', 'center');
  await expect(ending.locator('button.app-download')).toHaveCount(1);
  await expect(ending.locator('a, img')).toHaveCount(0);
  await expect(footer).not.toContainText('운항 정보 출처');
  await expect(footer.locator('a[href*="data.go.kr"]')).toHaveCount(0);
  const logoGroup = footer.locator('.footer-logo');
  await expect(logoGroup.locator('img')).toHaveCount(1);
  const headerWordmark = page.locator('header.top .brand-wordmark');
  const footerLogo = footer.getByRole('img', { name: 'Sandeul' });
  await expect(footerLogo).toHaveAttribute('src', /\/brand\/wordmark\.svg$/);
  await expect(headerWordmark).toHaveAttribute('src', await footerLogo.getAttribute('src'));
  await expect(footerLogo).toHaveCSS('opacity', '1');
  await expect(footer.locator('.brand-icon')).toHaveCount(0);
  await expect.poll(() => footerLogo.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('header.top .brand img')).toHaveCount(1);
  await expect(headerWordmark).toHaveCSS('filter', 'none');
  const contact = footer.locator('address');
  const policies = footer.getByRole('navigation', { name: '약관 및 정책' });
  await expect(footer.getByRole('link', { name: /서비스 소개|업데이트 내역/ })).toHaveCount(0);
  await expect(contact.getByText('Contact', { exact: true })).toBeVisible();
  await expect(contact.getByRole('link', { name: 'contact@sandeul.app' })).toHaveAttribute('href', 'mailto:contact@sandeul.app');
  for (const [name, href] of [['개인정보 처리방침', /\/privacy\/?$/], ['서비스 이용약관', /\/terms\/?$/]]) {
    const link = policies.getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href', href);
    await expect(link).toHaveCSS('font-weight', '400');
    await expect(link.locator('strong')).toHaveCount(0);
  }
  await expect(footer.locator('.footer-inner a')).toHaveCount(1);
  await expect(footer).not.toContainText(/데이터 안내|GitHub/);
  const copyright = footer.locator('small');
  await expect(copyright).toHaveText('© 2027 Sandeul. All rights reserved.');

  for (const width of [1920, 1440, 1280, 1024, 860, 859, 840, 839, 768, 761, 760, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const grid = await cards.boundingBox();
    const heading = await title.boundingBox();
    const summary = await description.boundingBox();
    const phone = await preview.boundingBox();
    expect(grid.x + grid.width / 2).toBeCloseTo(width / 2, 0);
    expect(heading.y - phone.y - phone.height).toBeGreaterThan(74);
    expect(heading.x).toBeCloseTo(grid.x, 0);
    expect(summary.x).toBeCloseTo(grid.x, 0);
    expect(summary.y).toBeGreaterThanOrEqual(heading.y + heading.height);
    expect(grid.y - summary.y - summary.height).toBeGreaterThan(20);
    expect(await title.evaluate(el => el.offsetHeight / parseFloat(getComputedStyle(el).lineHeight))).toBeCloseTo(1, 1);
    expect((await footer.boundingBox()).width).toBe(width);
    expect(await footer.evaluate(el => el.scrollWidth)).toBe(width);
    const inset = width >= 1024 ? Math.max(56, Math.min(72, width * .1 - 72))
      : Math.max(20, Math.min(32, width * .042));
    const stacked = width <= 844;
    const mark = await footerLogo.boundingBox();
    const headerMark = await headerWordmark.boundingBox();
    expect(mark.width).toBe(stacked ? 163 : 198);
    expect(headerMark.width).toBeGreaterThanOrEqual(108);
    for (const box of [mark, headerMark]) {
      expect(box.width / box.height).toBeCloseTo(891 / 132, 1);
    }
    const address = await contact.boundingBox();
    const info = await copyright.boundingBox();
    const legal = await policies.boundingBox();
    const wordmark = await closingMark.boundingBox();
    expect(mark.x).toBeCloseTo(inset, 0);
    expect(info.x).toBeCloseTo(mark.x, 0);
    expect(wordmark.x + wordmark.width / 2).toBeCloseTo(width / 2, 0);
    expect(wordmark.y).toBeGreaterThan(address.y + address.height);
    expect(info.y).toBeGreaterThan(wordmark.y + wordmark.height);
    if (stacked) {
      expect(address.x).toBeCloseTo(mark.x, 0);
      expect(address.y).toBeGreaterThan(mark.y + mark.height);
      expect(legal.y).toBeGreaterThan(info.y + info.height);
      expect(legal.x).toBeCloseTo(inset, 0);
      expect(wordmark.width / wordmark.height).toBeCloseTo(2.72, 1);
      await expect(closingMark).toHaveCSS('mask-image', /i-know-your-eta-stacked\.svg/);
    } else {
      const label = await contact.getByText('Contact', { exact: true }).boundingBox();
      const letteringTop = mark.y + mark.height * (16 / 132);
      expect(Math.abs(letteringTop - (label.y + 5))).toBeLessThan(1);
      expect(address.x + address.width).toBeCloseTo(width - inset, 0);
      expect(legal.x + legal.width).toBeCloseTo(width - inset, 0);
      expect(legal.y + legal.height / 2).toBeCloseTo(info.y + info.height / 2, 0);
      expect(wordmark.width).toBeCloseTo(width - 160, 0);
      expect(wordmark.width / wordmark.height).toBeCloseTo(7.50, 1);
    }
    expect((await ending.boundingBox()).width).toBeCloseTo(width, 0);
    const downloadSize = await downloadTitle.evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    expect(downloadSize).toBeGreaterThan(await title.evaluate(el => parseFloat(getComputedStyle(el).fontSize)));
    expect(await downloadTitle.evaluate(el => el.offsetHeight / parseFloat(getComputedStyle(el).lineHeight))).toBeCloseTo(1, 1);
    expect((await downloadButton.boundingBox()).height).toBe((await privacyButton.boundingBox()).height);
    const logo = await page.getByRole('link', { name: '산들 홈' }).boundingBox();
    const menu = await page.getByRole('navigation', { name: '주요 메뉴' }).boundingBox();
    const mcp = await page.getByRole('button', { name: 'MCP', exact: true }).boundingBox();
    const download = await page.getByRole('navigation', { name: '주요 메뉴' }).getByRole('button', { name: '앱 다운로드', exact: true }).boundingBox();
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

test('the assistant spans both rows on desktop and both columns on phones', async ({ page }) => {
  await page.goto('/#overview');
  await page.evaluate(() => document.fonts.ready);
  const panels = page.locator('#overview article');
  for (const width of [1440, 1024, 761, 760, 500, 390, 360, 330, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const [assistant, airport, trip] = await panels.evaluateAll(items =>
      items.map(item => item.getBoundingClientRect().toJSON()));
    if (width > 760) {
      expect(assistant.top).toBeCloseTo(airport.top, 0);
      expect(assistant.bottom).toBeCloseTo(trip.bottom, 0);
      expect(airport.left).toBeCloseTo(trip.left, 0);
      expect(airport.right).toBeCloseTo(trip.right, 0);
      expect(assistant.left - airport.right).toBeCloseTo(12, 0);
      expect(trip.top - airport.bottom).toBeCloseTo(12, 0);
    } else {
      expect(assistant.left).toBeCloseTo(airport.left, 0);
      expect(assistant.right).toBeCloseTo(trip.right, 0);
      expect(airport.top).toBeCloseTo(trip.top, 0);
      expect(airport.bottom).toBeCloseTo(trip.bottom, 0);
      expect(airport.top).toBeGreaterThan(assistant.bottom);
      expect(trip.left).toBeGreaterThan(airport.right);
    }
    const copy = await panels.evaluateAll(items => items.map(panel => {
      const style = getComputedStyle(panel);
      const box = panel.getBoundingClientRect();
      const heading = panel.querySelector('h3').getBoundingClientRect();
      const body = panel.querySelector('p').getBoundingClientRect();
      return {
        left: box.left + parseFloat(style.paddingLeft),
        bottom: box.bottom - parseFloat(style.paddingBottom),
        titleTop: heading.top, titleLeft: heading.left,
        bodyLeft: body.left, bodyBottom: body.bottom,
        align: style.textAlign,
      };
    }));
    if (width <= 760) expect(copy[1].titleTop).toBeCloseTo(copy[2].titleTop, 0);
    for (const panel of copy) {
      expect(panel.align).toBe('left');
      expect(panel.titleLeft).toBeCloseTo(panel.left, 0);
      expect(panel.bodyLeft).toBeCloseTo(panel.left, 0);
      expect(panel.bodyBottom).toBeCloseTo(panel.bottom, 0);
    }
    const overflow = await page.locator('#overview, #overview :is(article, h2, h3, p)').evaluateAll(nodes =>
      nodes.filter(el => el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight)
        .map(el => el.textContent));
    expect(overflow, `Overview overflow at ${width}px`).toEqual([]);
  }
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
