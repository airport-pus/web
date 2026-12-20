import { test, expect } from '@playwright/test';

test.use({ reducedMotion: 'no-preference' });
for (const width of [390, 1440]) {
  test(`queue, typed request and reminder scrub both ways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({width, height: 844});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    const scene = page.locator('.scene');
    const stage = scene.locator('.scene-stage');
    await expect(scene).toHaveAttribute('data-motion', '');
    await page.evaluate(() => document.fonts.ready);
    for (const selector of ['.push-flight', '.scan', '.queue-words span:first-child', '.queue-words span:last-child', '.reminder strong', '.typed', '.chat-reply', '.push-body']) {
      await expect(scene.locator(selector)).toHaveCSS('font-family', /^Pretendard/);
    }
    await expect(stage).toHaveCSS('border-radius',width === 390 ? '24px' : '32px');
    await expect(stage).toHaveCSS('background-color','rgb(255, 255, 255)');
    await expect(scene.locator('.listen')).toHaveCSS('color','rgb(49, 130, 246)');
    await expect(stage).toHaveCSS('background-image','none');
    expect(await stage.evaluate(el => getComputedStyle(el,'::before').content)).toBe('none');
    await expect(page.locator('.introPage')).toHaveCSS('background-color','rgb(255, 255, 255)');
    const panel = await stage.boundingBox();
    expect(panel.x).toBeGreaterThanOrEqual(20);
    expect(panel.x * 2 + panel.width).toBeCloseTo(width, 0);
    const { start, distance } = await scene.evaluate(el => {
      const stage = el.querySelector('.scene-stage');
      return {
        start: el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(stage).top),
        distance: el.offsetHeight - stage.offsetHeight,
      };
    });
    async function seek(progress, count) {
      await page.evaluate(top => new Promise(done => {
        scrollTo({top, behavior:'instant'});
        requestAnimationFrame(() => requestAnimationFrame(() => done()));
      }), start+distance*progress);
      const box = await stage.boundingBox();
      expect(Math.abs(box.y + box.height/2 - 422)).toBeLessThan(2);
      const visible = await scene.locator('.traveller').evaluateAll(nodes =>
        nodes.filter(el => Number(getComputedStyle(el).opacity)>.99).length
      );
      expect(visible).toBe(count);
    }
    await expect(scene.locator('video, .bell, .flight-result, .aircraft')).toHaveCount(0);
    await expect(page.locator('main')).not.toContainText(/제때 떠|14:20|출발 예정|어느 줄|더 빨라|5분 정도|검색대별 대기/);
    const lead = scene.locator('[data-mood="lead"]');
    const expectPose = pose => expect(lead).toHaveAttribute('data-expression', pose);
    await expect(scene).not.toContainText('주차');
    await expect(scene).not.toHaveAttribute('aria-label', /주차/);
    await expect(page.locator('#parking')).toContainText('주차 안내');
    await seek(.01,1);
    await expect(scene.locator('.scan')).toHaveCSS('opacity','1');
    await expectPose('scan');
    const firstLook = Number(await lead.getAttribute('data-focus'));
    await seek(.058,1);
    expect(Number(await lead.getAttribute('data-focus'))).toBeGreaterThan(firstLook);
    await seek(.16,1);
    await expectPose('question');
    await seek(.24,2);
    await seek(.315,3);
    await seek(.41,4);
    await expectPose('check-line');
    await expect(scene.locator('[data-mood="happy"], [data-mood="wink"]')).toHaveCount(0);
    const bounds = await scene.locator('.queue-words span').evaluateAll(nodes => nodes.map(el => el.getBoundingClientRect()));
    expect(bounds[0].left).toBeGreaterThan(panel.x);
    expect(bounds[1].right).toBeLessThan(panel.x + panel.width);
    await expect(scene.locator('.flight-selection, .departure, .flight-saved')).toHaveCount(0);
    await expect(scene).not.toContainText(/내 비행기는|등록했어요/);
    await expect(page.locator('main')).toContainText('목록에서 내 항공편을 등록하고');
    const typed = scene.locator('.typed');
    const request = '내 비행기 출발 1시간 전에 알려줘';
    const queued = await lead.boundingBox();
    await seek(.508,1);
    await expect(lead).toHaveCSS('opacity','1');
    await seek(.55,1);
    await expectPose('read');
    await expect(lead).toHaveAttribute('data-focus','0');
    await expect(typed).toHaveText('');
    await expect(scene.locator('.queue-words span').first()).toHaveCSS('opacity','0');
    await expect(scene.locator('.composer')).toHaveCSS('opacity',/^0\.999|^1$/);
    expect((await lead.boundingBox()).width).toBeGreaterThan(queued.width);
    await seek(.62,1);
    const partial = await typed.textContent();
    expect(partial.length).toBeGreaterThan(0);
    expect(partial.length).toBeLessThan(request.length);
    expect(request.startsWith(partial)).toBe(true);
    await seek(.70,1);
    await expect(lead).toHaveAttribute('data-focus','1');
    await expect(typed).toHaveText(request);
    await expect(scene.locator('.send')).toHaveCSS('opacity','1');
    await seek(.785,1);
    await expectPose('reply');
    await seek(.83,1);
    await expectPose('confirm');
    // Watch the dark eyes in the actual canvas while the scroll position stays fixed.
    const movement = await lead.locator('canvas').evaluate(async canvas => {
      const ctx = canvas.getContext('2d');
      const start = performance.now();
      const samples = [];
      do {
        const {data, width} = ctx.getImageData(0,0,canvas.width,canvas.height);
        let sum = 0, count = 0;
        for (let i=0; i<data.length; i+=4) {
          if (data[i+3]>200 && data[i]<90 && data[i+1]<90) {
            sum += Math.floor(i/(4*width));
            count++;
          }
        }
        if (count) samples.push(sum/count/canvas.height);
        await new Promise(requestAnimationFrame);
      } while (performance.now()-start < 1000);
      return Math.max(...samples) - Math.max(samples[0],samples.at(-1));
    });
    expect(movement).toBeGreaterThan(.15);
    await expect(scene.locator('.send')).toHaveCSS('opacity','0');
    await expect(scene.locator('.chat-reply')).toHaveCSS('opacity','1');
    await expect(scene.locator('.chat-reply')).toHaveText('네, 출발 1시간 전에 알려드릴게요!');
    for (const selector of ['.composer','.chat-reply']) {
      const bubble = await scene.locator(selector).boundingBox();
      expect(bubble.x).toBeGreaterThan(panel.x);
      expect(bubble.x+bubble.width).toBeLessThan(panel.x + panel.width);
    }
    await seek(.94,1);
    await expectPose('notice');
    const arrival = await scene.locator('.reminder').boundingBox();
    await seek(1,1);
    await expectPose('smile');
    await expect(scene.locator('.reminder')).toHaveCSS('opacity','1');
    const banner = scene.locator('.reminder');
    await expect(banner.locator('strong')).toHaveText('산들');
    await expect(banner.locator('.push-time')).toHaveText('지금');
    await expect(banner.locator('.push-body')).toHaveText('출발까지 1시간 남았어요!');
    await expect(banner.locator('.push-flight')).toHaveText('KE1533 · 김해 → 제주 · 15:10 출발');
    await expect(banner.locator('img')).toHaveJSProperty('naturalWidth', 180);
    const rect = await banner.boundingBox();
    expect(rect.y).toBeGreaterThan(arrival.y);
    expect(rect.x).toBeGreaterThan(panel.x);
    expect(rect.x+rect.width).toBeLessThan(panel.x + panel.width);
    await expect(scene.locator('.composer')).toHaveCSS('opacity','0');
    await seek(.62,1);
    await expectPose('read');
    await expect(lead).toHaveAttribute('data-focus',String(partial.length/request.length));
    await expect(typed).toHaveText(partial);
    await expect(scene.locator('.reminder')).toHaveCSS('opacity','0');
    await seek(.41,4);
    await expectPose('check-line');
    await expect(typed).toHaveText('');
    await expect(scene.locator('.composer')).toHaveCSS('opacity','0');
    await seek(.24,2);
    await seek(.01,1);
    await expectPose('scan');
    await page.emulateMedia({reducedMotion:'reduce'});
    await expect(scene).not.toHaveAttribute('data-motion', '');
    expect(await lead.getAttribute('data-expression')).toBeNull();
    await expect(scene.locator('.full-message')).toBeVisible();
    await expect(banner).toBeVisible();
    await expect(scene.locator('.chat-reply')).toBeVisible();
    expect((await scene.boundingBox()).height).toBeLessThan(844);
    await page.getByRole('link',{name:'산들 시작하기'}).click();
    await expect(page.locator('#features')).toBeInViewport();
    await expect(page.getByRole('heading',{name:'출발 시각이 바뀌었나요?'})).toBeVisible();
    expect(errors).toEqual([]);
  });
}
