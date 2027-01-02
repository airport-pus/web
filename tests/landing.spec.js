import { test, expect } from '@playwright/test';

// scrollIntoView takes the sticky header's scroll padding into account.
// Measure against the viewport itself for the scroll trigger.
function placeAt(locator, fraction) {
  return locator.evaluate((el, ratio) => {
    window.scrollBy({ top: el.getBoundingClientRect().top - innerHeight * ratio, behavior: 'instant' });
  }, fraction);
}

test('the tab uses the Sandeul signal and the installed app keeps its character icon', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('산들, 나만의 든든한 공항 비서');
  const icon = page.locator('link[rel="icon"]');
  await expect(icon).toHaveAttribute('href', '/brand/signal.svg');
  const response = await page.request.get(await icon.getAttribute('href'));
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('image/svg+xml');
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', '/brand/morning-180.png');
  const manifest = await (await page.request.get('/manifest.webmanifest')).json();
  expect(manifest.name).toBe(await page.title());
  expect(manifest.icons.map(icon => icon.src)).toEqual(['brand/morning-192.png', 'brand/morning-512.png']);
});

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
    await expect(title.locator('span').last()).toHaveCSS('filter', 'blur(0px)');
    await expect(footer.locator('.footer-inner')).not.toBeInViewport();
    const sky = page.locator('.landing-ending');
    await expect(sky).toHaveCSS('background-image', /^linear-gradient\(/);
    await expect(sky).toBeInViewport();

    // The sky and invitation scroll the same distance as the page.
    const elements = [sky, title, button];
    const positions = await Promise.all(elements.map(el => el.boundingBox()));
    const { height } = page.viewportSize();
    const [, headingBox, buttonBox] = positions;
    const center = (headingBox.y + buttonBox.y + buttonBox.height) / 2;
    expect(center / height).toBeGreaterThan(0.7);
    await expect(button).toBeInViewport({ ratio: 1 });
    const distance = Math.floor(height / 8);
    await page.evaluate(dy => window.scrollBy({ top: -dy, behavior: 'instant' }), distance);
    await expect.poll(async () => (await download.boundingBox()).y).toBeCloseTo(distance, 0);
    await expectUnobstructed();
    for (const [index, el] of elements.entries()) {
      expect((await el.boundingBox()).y - positions[index].y).toBeCloseTo(distance, 0);
    }
    await expect(title).toHaveCSS('opacity', '1');
    await button.click();
    await expect(page.locator('#ai-toast')).toBeVisible();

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
  const privacy = page.getByRole('region', { name: '개인정보 보호' });
  await expect(page.locator('#faq, a[href="#faq"]')).toHaveCount(0);
  const updates = page.getByRole('region', { name: '산들 업데이트 내역' });
  for (const section of [privacy, updates]) {
    await expect(section).toHaveAttribute('lang', 'ko');
    await expect(section).toContainText(/[가-힣]/);
  }
  await expect(privacy).toContainText('일정은 처음 저장한 브라우저에만 남아 있어요.');
  await expect(privacy).not.toContainText('내 여행방 열기');
  const overview = page.locator('#overview');
  for (const selector of ['h2', '.overview-description', 'h3', 'article p']) {
    const source = overview.locator(selector).first();
    const target = privacy.locator(selector === 'article p' ? '.privacy-cards p' : selector).first();
    await expect(target).toHaveCSS('font-family', await source.evaluate(el => getComputedStyle(el).fontFamily));
  }
  const cards = privacy.locator('.privacy-cards a');
  await expect(cards).toHaveCount(3);
  await expect(cards.nth(0)).toHaveAttribute('href', '/privacy#contact');
  await expect(cards.nth(1)).toHaveAttribute('href', '/privacy#delete');
  await expect(cards.nth(2)).toHaveAttribute('href', '/privacy#calendar');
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
  await privacy.getByRole('link', { name: '업데이트' }).click();
  await expect(page).toHaveURL(/#updates$/);
  for (const [index, anchor] of ['contact', 'delete', 'calendar'].entries()) {
    await cards.nth(index).click();
    await expect(page.locator('#' + anchor)).toBeInViewport();
    await page.goBack();
    await expect(privacy).toBeVisible();
  }
  await privacy.getByRole('link', { name: '개인정보 처리방침' }).click();
  await expect(page).toHaveURL('/privacy');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('개인정보 처리방침');
});

test('updates show the newest entry first and support keyboard and touch layouts', async ({ page }) => {
  await page.goto('/#updates');
  const section = page.getByRole('region', { name: '산들 업데이트 내역' });
  const summaries = section.locator('summary');
  const bodies = section.locator('details p');
  const dates = await summaries.locator('time').evaluateAll(nodes => nodes.map(el => el.dateTime));
  expect(dates.length).toBeGreaterThanOrEqual(3);
  expect(dates).toEqual([...dates].sort().reverse());
  await expect(summaries.first().locator('time')).toHaveText(/^\d{4}년 \d{1,2}월 \d{1,2}일$/);
  await expect(section.locator('details[open]')).toHaveCount(1);
  await expect(bodies.first()).toBeVisible();
  await expect(section.locator('h2')).toHaveCSS('font-family', /Pretendard/);
  await expect(summaries.first().locator('span')).toHaveCSS('font-family', /Pretendard/);
  await expect(bodies.first()).toHaveCSS('font-family', /Pretendard/);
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
  await section.getByRole('link', { name: '휴대폰 화면' }).click();
  await expect(page.locator('#features')).toBeInViewport();
  await section.locator('details:has(a[href$="#calendar"]) summary').click();
  await section.getByRole('link', { name: '내보낸 일정 관리하기' }).click();
  await expect(page.locator('#calendar')).toBeInViewport();
});

test.describe('before hydration', () => {
  test.use({ javaScriptEnabled: false });
  test('the home page serves matching Open Graph and X cards without JavaScript', async ({ page }) => {
    await page.goto('/');
    const meta = key => page.locator(`head meta[${key.startsWith('og:') ? 'property' : 'name'}="${key}"]`).getAttribute('content');
    const url = 'https://sandeul-team.github.io/web/';
    expect(await meta('og:url')).toBe(url);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', url);
    const image = new URL(await meta('og:image'));
    expect(image.href).toMatch(/^https:\/\/sandeul-team\.github\.io\/web\/brand\/sandeul-og\.png\?v=.+/);
    expect(await meta('og:image:alt')).toContain('SANDEUL');
    expect(await meta('twitter:card')).toBe('summary_large_image');
    expect(await meta('description')).toContain('여행 일정');
    for (const key of ['og', 'twitter']) {
      expect(await meta(key + ':title')).toBe(await page.title());
      expect(await meta(key + ':description')).toBe(await meta('description'));
      expect(await meta(key + ':image')).toBe(image.href);
      expect(await meta(key + ':image:alt')).toBe(await meta('og:image:alt'));
    }
    const png = await page.request.get(image.pathname.replace('/web/', '/'));
    expect(png.headers()['content-type']).toContain('image/png');
    const bytes = await png.body();
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1200, 630]);
    expect(await meta('og:image:width')).toBe('1200');
    expect(await meta('og:image:height')).toBe('630');
  });

  test('the server sends the styled hero and preview without the map or closing banner', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('나만의 든든한 공항 비서');
    await expect(page.locator('.top')).toHaveCSS('height', '60px');
    await expect(page.locator('.opening .phone-stage#features')).toBeVisible();
    await expect(page.locator('.flight-story, .route-map, .closing')).toHaveCount(0);
    await expect(page.locator('.signature')).toHaveCSS('font-family', /Pretendard/);
    await expect(page.locator('#features > div > div')).toHaveCSS('border', '8px solid rgb(21, 21, 22)');
  });

  test('the overview follows the phone on a tall mobile screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const overview = page.locator('#overview');
    await expect(page.locator('#overview-title')).toBeInViewport();

    // Sample the CSS timeline directly so the assertion is independent of page load time.
    const frames = await page.evaluate(() => {
      const elements = ['.signature', '.phone-stage', '#overview'].map(s => document.querySelector(s));
      for (const el of elements) el.style.animationFillMode = 'both';
      const animations = elements.map(el => el.getAnimations()[0]);
      const seek = time => {
        for (const animation of animations) {
          animation.pause();
          animation.currentTime = time;
        }
        return elements.map(el => Number(getComputedStyle(el).opacity));
      };
      const samples = [seek(350), seek(580), seek(860), seek(1600)];
      seek(0);
      return samples;
    });
    expect(frames[0][0]).toBeGreaterThan(0);
    expect(frames[0].slice(1)).toEqual([0, 0]);
    expect(frames[1][1]).toBeGreaterThan(0);
    expect(frames[1][2]).toBe(0);
    expect(frames[2][2]).toBeGreaterThan(0);
    expect(frames[2][2]).toBeLessThan(frames[2][1]);
    expect(frames[3]).toEqual([1, 1, 1]);
    await expect(overview).toHaveCSS('opacity', '0');
    await page.goto('/#overview');
    await expect(overview).toHaveCSS('opacity', '1');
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

for (const width of [390, 1440]) {
  test(`the header sharpens and the opening rises once at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.addInitScript(() => {
      window.__entrances = [];
      document.addEventListener('animationstart', ({ target, animationName }) => {
        if (target.matches('.top > .shell, .opening > *')) {
          window.__entrances.push([target.classList[0], animationName]);
        }
      });
    });
    await page.goto('/');
    const header = page.locator('.top > .shell');
    const phone = page.locator('#features');
    const entrances = () => page.evaluate(() => window.__entrances);
    await expect.poll(entrances).toEqual([
      ['greeting', 'intro-rise'], ['shell', 'header-focus'], ['signature', 'intro-rise'],
      ['tagline', 'intro-rise'], ['actions', 'intro-rise'], ['phone-stage', 'intro-rise'],
    ]);
    await expect(header).toHaveCSS('filter', 'none');
    await expect(phone).toHaveCSS('transform', 'none');
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await expect(page.locator('#overview-title')).toHaveAttribute('data-reveal', 'pending');
    await page.locator('#overview-title').scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(header).toBeInViewport();
    await expect(page.locator('.signature')).toHaveCSS('opacity', '1');
    expect(await entrances()).toHaveLength(6);

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(header).toHaveCSS('animation-name', 'none');
    await expect(phone).toHaveCSS('animation-name', 'none');
    expect(await entrances()).toEqual([]);
  });

  test(`lower sections rise once just before the viewport midpoint at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 780 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const title = page.locator('#privacy-title');
    const description = page.locator('#privacy .overview-description');
    const cards = page.locator('.privacy-cards a');
    await expect(title).toHaveCSS('opacity', '0');
    await expect(page.locator('.signature')).toHaveCSS('opacity', '1');
    await page.evaluate(() => {
      window.__rises = [];
      document.addEventListener('animationstart', event => {
        if (event.animationName === 'intro-rise') window.__rises.push(event.target);
      });
    });
    await placeAt(title, .65);
    await expect(title).toBeInViewport();
    await expect(page.locator('.service-grid article').last()).not.toHaveAttribute('data-reveal', 'pending');
    await expect(title).toHaveAttribute('data-reveal', 'pending');
    await placeAt(title, .63);
    await expect.poll(() => title.evaluate(el => window.__rises.includes(el))).toBe(true);
    await expect(title).toHaveCSS('animation-duration', '1.2s');
    await expect(description).toHaveAttribute('data-reveal', 'pending');
    await placeAt(description, .63);
    await expect.poll(() => description.evaluate(el => window.__rises.includes(el))).toBe(true);
    await expect(title).toHaveCSS('opacity', '1');
    await expect(title).toHaveCSS('transform', 'none');
    await expect(description).toHaveCSS('opacity', '1');
    await cards.last().evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(cards.last()).toHaveCSS('opacity', '1');
    expect(await cards.last().evaluate(el => window.__rises.includes(el))).toBe(true);
    await expect(page.locator('.privacy-cards [data-reveal="pending"]')).toHaveCount(0);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(title).not.toBeInViewport();
    await expect(title).toHaveCSS('opacity', '1');
    await title.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(title).toBeInViewport();
    await expect(title).toHaveCSS('transform', 'none');
    expect(await title.evaluate(el => window.__rises.filter(item => item === el).length)).toBe(1);
  });
}

test('focus and a change to reduced motion immediately reveal content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const firstLink = page.locator('.privacy-actions a').first();
  const button = page.locator('#download button');
  await expect(button).toHaveCSS('opacity', '0');
  await firstLink.focus();
  await expect(firstLink).toBeFocused();
  await expect(firstLink).toBeInViewport();
  await expect(page.locator('.privacy-actions')).toHaveCSS('opacity', '1');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const content = page.locator('.section-title, .overview-description, .service-grid article, .privacy-cards a, .updates details');
  await expect.poll(() => content.evaluateAll(items => items.every(el => {
    const style = getComputedStyle(el);
    return style.opacity === '1' && style.transform === 'none' && style.animationName === 'none';
  }))).toBe(true);
  await expect(button).toHaveCSS('opacity', '1');
  await button.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(button).toBeInViewport();
  await expect(button).toHaveCSS('animation-name', 'none');
});

test('card text moves with its card on a fast scroll, and independently on a slow scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const card = page.locator('.service-assistant');
  const copy = card.locator('h3');
  await expect(copy).toHaveCSS('opacity', '0');
  await page.evaluate(() => {
    window.__cardRises = [];
    document.addEventListener('animationstart', event => {
      if (event.animationName === 'intro-rise') window.__cardRises.push(event.target);
    });
  });
  await placeAt(card, .60);
  await expect(card).toHaveCSS('opacity', '1');
  await expect(card).toHaveCSS('transform', 'none');
  await expect(copy).toHaveCSS('opacity', '0');
  await placeAt(copy, .56);
  await expect.poll(() => copy.evaluate(el => window.__cardRises.includes(el))).toBe(true);
  const trip = page.locator('.service-trip');
  await expect(trip).toHaveCSS('opacity', '1');
  expect(await trip.evaluate(el => window.__cardRises.includes(el))).toBe(true);
  expect(await trip.evaluate(el => window.__cardRises.includes(el.querySelector('h3')))).toBe(false);
});

for (const width of [390, 1440]) {
  test(`the invitation comes into focus word by word as the page scrolls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const title = page.locator('#download-title');
    const words = title.locator('span');
    await expect(words).toHaveText(['다음', '여행은', '산들로', '시작하세요.']);
    await placeAt(title, .65);
    await expect(title).toBeInViewport();
    await expect(page.locator('.updates [data-reveal="pending"]')).toHaveCount(0);
    await expect(words.first()).toHaveCSS('opacity', '0.14');
    await expect(page.locator('#download button')).toHaveAttribute('data-reveal', 'pending');
    await placeAt(title, .57);
    await expect(words.first()).toHaveCSS('opacity', '1');
    await expect.poll(() => words.evaluateAll(nodes => {
      const opacities = nodes.map(node => Number(getComputedStyle(node).opacity));
      return opacities.every((value, i) => !i || opacities[i - 1] > value);
    })).toBe(true);
    await expect(words.last()).toHaveCSS('filter', /blur\([1-9]/);
    await expect(title).toHaveCSS('transform', 'none');
    // A single large wheel step should still show each word in order.
    await placeAt(title, .65);
    await expect(words.first()).toHaveCSS('opacity', '0.14');
    const elapsed = await title.evaluate(async el => {
      const words = el.querySelectorAll('span');
      const start = performance.now();
      window.scrollBy({ top: el.getBoundingClientRect().top - innerHeight * .49, behavior: 'instant' });
      const appeared = new Set();
      while (performance.now() - start < 3000) {
        await new Promise(requestAnimationFrame);
        const visible = Array.from(words, word => Number(getComputedStyle(word).opacity) > .5);
        appeared.add(visible.filter(Boolean).length);
        if (getComputedStyle(words[words.length - 1]).opacity === '1') break;
      }
      return { stages: [...appeared], duration: performance.now() - start };
    });
    expect(elapsed.stages).toEqual([0, 1, 2, 3, 4]);
    expect(elapsed.duration).toBeGreaterThan(950);
    await expect(words.last()).toHaveCSS('opacity', '1');
    await expect(words.last()).toHaveCSS('filter', 'blur(0px)');
    await expect(page.locator('#download button')).toHaveCSS('opacity', '1');
    await placeAt(title, .57);
    await expect(words.last()).toHaveCSS('filter', /blur\([1-9]/);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(words.last()).toHaveCSS('filter', 'none');
    await expect(words.last()).toHaveCSS('opacity', '1');
  });
}

test('the latest launch notice replaces the previous message and restarts its timer', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  const notice = page.locator('#ai-toast');
  await page.locator('#mcp-button').click();
  await expect(notice).toContainText('MCP 연결');
  await page.clock.fastForward(1500);
  await page.locator('header .app-download').click();
  await page.clock.fastForward(1000);
  await expect(notice).toBeVisible();
  await expect(notice).toHaveText('산들 앱은 출시 준비 중이에요.');
  await page.clock.fastForward(1300);
  await expect(notice).toBeHidden();
});
