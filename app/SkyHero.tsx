'use client';

import { useEffect, useRef } from 'react';
import { withBasePath } from '../src/site-path';
import { SkyHeroLayout } from '../src/styles/sky-hero';

const FRAME_INTERVAL = 1000 / 40;

export default function SkyHero() {
  const root = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current!;
    const container = view.current!;
    const events = new AbortController();
    const { signal } = events;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let sky: ReturnType<typeof import('../src/scenes/cloud-sea')['createCloudSea']> | undefined;
    let frame = 0, last = 0, time = 0, visible = true, slow = 0;

    function draw() {
      const climb = reduced.matches ? 0 : Math.min(1, Math.max(0, scrollY / section.clientHeight));
      sky?.render(time, climb, pointer.x, pointer.y);
    }
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const elapsed = now - last;
      if (elapsed < FRAME_INTERVAL - 2) return;
      // 한 장면을 그리는 간격이 계속 길면 해상도를 한 단계 낮춘다.
      slow = last && elapsed > 45 && elapsed < 1000 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 24) { sky?.lighten(); slow = 0; }
      last = now;
      time += Math.min(elapsed / 1000, .06);
      pointer.x += (pointer.tx - pointer.x) * .045;
      pointer.y += (pointer.ty - pointer.y) * .045;
      draw();
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame = last = 0;
      if (!sky || signal.aborted) return;
      if (reduced.matches) draw();
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    }

    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    const size = new ResizeObserver(() => { sky?.resize(); if (sky) draw(); });
    void import('../src/scenes/cloud-sea').then(({ createCloudSea }) => {
      if (signal.aborted) return;
      sky = createCloudSea(container);
      draw();
      section.dataset.ready = 'true';
      visibility.observe(section);
      size.observe(container);
      sync();
      // 정지 화면에서도 나중에 도착한 꼬리 로고가 보이도록 한 번 더 그린다.
      const logo = new Image();
      logo.onload = () => requestAnimationFrame(() => { if (!signal.aborted) draw(); });
      logo.src = withBasePath('/brand/symbol.svg');
    }).catch(() => { /* WebGL을 쓸 수 없으면 CSS 하늘을 그대로 둔다. */ });

    document.addEventListener('visibilitychange', sync, { signal });
    reduced.addEventListener('change', sync, { signal });
    section.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      pointer.tx = event.clientX / innerWidth * 2 - 1;
      pointer.ty = event.clientY / innerHeight * 2 - 1;
    }, { signal });
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      sky?.dispose();
      delete section.dataset.ready;
    };
  }, []);

  return (
    <SkyHeroLayout ref={root} aria-labelledby="hero-title">
      <div className="view" ref={view} aria-hidden="true" />
      <div className="copy">
        <h1 id="hero-title">공항 정보는 한눈에,<br />여행 전 산들에서 시작하세요.</h1>
        <p>출발과 도착 시간, 보안검색 줄, 주차 빈자리까지.<br />국내 공항 소식을 한곳에서 보고 가볍게 떠나세요.</p>
        <button type="button" className="app-download">앱 다운로드</button>
      </div>
    </SkyHeroLayout>
  );
}
