'use client';

import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { withBasePath } from '../src/site-path';
import { landingTitle } from '../src/styles/hero';
// Natural Earth 110m via world-atlas, sampled every 8 units in the projected 1080 × 720 map.
import land from './land-points.json';

const Story = styled.section`
  scroll-margin-top: -60px;
  font-family: 'Sandeul Pretendard', Pretendard, sans-serif;
  text-align: center;
  .scene {
    overflow: clip;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 64px 12px 12px;
  }
  @media (min-height: 620px) and (prefers-reduced-motion: no-preference) {
    min-height: 185svh;
    .scene { position: sticky; top: 0; }
  }
  span { color: #3182f6; font-size: 16px; font-weight: 600; }
  h2 { ${landingTitle} font-family: inherit; margin: 8px 0; }
  p { color: var(--ink2); font-size: 18px; line-height: 1.65; margin: 0; }
  .map {
    position: relative;
    isolation: isolate;
    display: grid;
    place-items: center;
    container-type: size;
    width: min(100%, 1240px);
    height: min(62vw, clamp(340px, 100svh - 270px, 720px));
    margin-top: 12px;
  }
  canvas { display: block; width: min(66%, 144cqh); aspect-ratio: 3 / 2; }
  .keepsakes {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    z-index: -1;
    pointer-events: none;
  }
  .keepsake {
    grid-area: 1 / 1;
    aspect-ratio: 1;
    translate: var(--x) var(--y);
    --sprite: url('${withBasePath('/assets/travel-essentials.webp')}');
    background: var(--sprite) no-repeat;
    background-size: 300% 200%;
  }
  .carry-on, .headphones {
    position: relative;
    isolation: isolate;
  }
  .carry-on::after, .headphones::after {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--blue);
    mix-blend-mode: color;
    opacity: .78;
    mask: var(--sprite) var(--tile) / 300% 200% no-repeat;
  }
  .carry-on { --tile: 0 0; --x: -39cqw; --y: -3cqh; width: 9%; rotate: -15deg; background-position: var(--tile); }
  .passport { --x: 32cqw; --y: -34cqh; width: 8%; rotate: 14deg; background-position: 50% 0; }
  .camera { --x: -33cqw; --y: -35cqh; width: 6.5%; rotate: 12deg; background-position: 100% 0; }
  .weekender { --x: 34cqw; --y: 30cqh; width: 8%; rotate: -10deg; background-position: 0 100%; }
  .compass { --x: -30cqw; --y: 30cqh; width: 5.5%; rotate: 20deg; background-position: 50% 100%; }
  .headphones { --tile: 100% 100%; --x: 39cqw; --y: -2cqh; width: 6.5%; rotate: 19deg; background-position: var(--tile); }
  @media (prefers-reduced-motion: no-preference) {
    .map:not([data-spread]) .keepsakes { visibility: hidden; }
    .map[data-spread] .keepsake {
      --spread-time: 1.1s;
      animation:
        spread-from-map var(--spread-time) cubic-bezier(.16,.72,.24,1) var(--delay, 0ms) backwards,
        keepsake-float var(--float-time, 2.8s) ease-in-out calc(var(--spread-time) + var(--delay, 0ms)) infinite alternate;
    }
    .keepsake:nth-child(even) { --spin: 38deg; --drift: 6px; }
    .keepsake:nth-child(3n) { --delay: 75ms; --float-time: 3.2s; }
    .keepsake:nth-child(3n + 1) { --delay: 145ms; --float-time: 2.4s; }
    @keyframes keepsake-float {
      from { translate: var(--x) var(--y); }
      to { translate: var(--x) calc(var(--y) + var(--drift, -7px)); }
    }
    @keyframes spread-from-map {
      from { opacity: 0; translate: 0 0; transform: scale(.35) rotate(var(--spin, -38deg)); }
      60% {
        translate: calc(var(--x) * 1.04) calc(var(--y) * 1.04);
        transform: scale(1.08) rotate(calc(var(--spin, -38deg) * -.12));
        animation-timing-function: ease-in-out;
      }
      to { translate: var(--x) var(--y); transform: scale(1) rotate(0deg); }
    }
  }
  @media (max-width: 690px) {
    .map { height: min(100vw - 24px, max(260px, 100svh - 370px)); margin-block: 60px 56px; }
    canvas { width: min(100%, 110cqh); }
    .carry-on { --x: -38cqw; --y: -37cqh; width: 15%; }
    .passport { --x: 33cqw; --y: -39cqh; width: 15%; }
    .camera { --x: -4cqw; --y: -43cqh; width: 12%; }
    .weekender { --x: 36cqw; --y: 41cqh; width: 14%; }
    .compass { --x: -6cqw; --y: 37cqh; width: 11%; }
    .headphones { --x: -39cqw; --y: 29cqh; width: 12%; }
  }
  @media (max-width: 540px) {
    h2 { font-size: min(8vw, 32px); }
    p { font-size: min(4vw, 16px); }
  }
`;

const mapWidth = 1080;
const mapHeight = 720;

// Match the latitude-dependent longitude spacing used to sample the land mask.
function project(lon: number, lat: number) {
  return {
    x: 540 + (lon - 80) * 5 * (1 - .27 * (lat / 90) ** 2),
    y: 426 - lat * 5,
  };
}

const origin = project(126.45, 37.46);
const routes = [
  { target: project(2.55, 49), bendX: 0, bendY: -180 }, // Paris
  { target: project(103.99, 1.36), bendX: -43, bendY: -34 }, // Singapore
  { target: project(151.18, -33.94), bendX: -46, bendY: 102 }, // Sydney
];
const keepsakes = ['carry-on', 'passport', 'camera', 'weekender', 'compass', 'headphones'];
const blue = '#3182f6';

function drawLand(ctx: CanvasRenderingContext2D, compact: boolean) {
  ctx.beginPath();
  for (const [x, y] of land) {
    ctx.moveTo(x + 2.38, y);
    ctx.arc(x, y, 2.38, 0, 2 * Math.PI);
  }
  ctx.fillStyle = compact ? '#c8d0da' : '#d1d8e1';
  ctx.fill();
}

function drawRoutes(ctx: CanvasRenderingContext2D, plane: Path2D, progress: number, factor: number) {
  function circle(x: number, y: number, radius: number, color: string) {
    ctx.beginPath();
    ctx.arc(x, y, radius * factor, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  }

  const { x: sx, y: sy } = origin;
  routes.forEach(({ target, bendX, bendY }, index) => {
    const { x: ex, y: ey } = target;
    const end = Math.min(1, Math.max(0, (progress - index * .215) / .57));
    const cx = (sx + ex) / 2 + bendX;
    const cy = (sy + ey) / 2 + bendY;
    const ax = sx + (cx - sx) * end, ay = sy + (cy - sy) * end;
    const bx = cx + (ex - cx) * end, by = cy + (ey - cy) * end;
    const x = ax + (bx - ax) * end, y = ay + (by - ay) * end;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(ax, ay, x, y);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#ffffffc9';
    ctx.lineWidth = 7 * factor;
    ctx.stroke();
    ctx.strokeStyle = blue;
    ctx.lineWidth = 3.2 * factor;
    ctx.setLineDash([4, 8]);
    ctx.stroke();
    ctx.setLineDash([]);
    circle(ex, ey, 10, 'white');
    circle(ex, ey, 6.5, blue);

    if (end > .045 && end < 1) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(by - ay, bx - ax));
      ctx.scale(1.12 * factor, 1.12 * factor);
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 4;
      ctx.stroke(plane);
      ctx.fillStyle = blue;
      ctx.fill(plane);
      ctx.restore();
    }
  });
  circle(sx, sy, 22, '#3182f62b');
  circle(sx, sy, 13, 'white');
  circle(sx, sy, 8.5, blue);
}

export default function TravelStory() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const section = canvas.closest('section')!;
    const ctx = canvas.getContext('2d');
    const terrain = document.createElement('canvas');
    terrain.width = 0;
    const terrainCtx = terrain.getContext('2d');
    if (!ctx || !terrainCtx) return;
    const plane = new Path2D('M18 0 Q17 -3 12 -3 L4 -3 -6 -16 -10 -16 -4 -3 -12 -2 -16 -7 -18 -7 -16 0 -18 7 -16 7 -12 2 -4 3 -10 16 -6 16 4 3 12 3 Q17 3 18 0');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const render = () => {
      frame = 0;
      const { top, width, bottom } = canvas.getBoundingClientRect();
      if (bottom < 0 || top > innerHeight) return;
      const pixels = Math.round(width * Math.min(devicePixelRatio, 2));
      const compact = width < 490;
      // The map stays still while scrolling. Repaint the dots only on resize.
      if (terrain.width !== pixels) {
        canvas.width = terrain.width = pixels;
        canvas.height = terrain.height = Math.round(pixels * mapHeight / mapWidth);
        terrainCtx.setTransform(pixels / mapWidth, 0, 0, canvas.height / mapHeight, 0, 0);
        drawLand(terrainCtx, compact);
      }
      const bounds = section.getBoundingClientRect();
      const travel = bounds.height - section.firstElementChild!.clientHeight;
      const progress = reduced.matches ? 1 : Math.min(1, Math.max(0,
        (innerHeight * .35 - bounds.top) / (innerHeight * .35 + travel)
      ));
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, pixels, canvas.height);
      ctx.drawImage(terrain, 0, 0);
      ctx.scale(pixels / mapWidth, canvas.height / mapHeight);
      drawRoutes(ctx, plane, progress, compact ? 1.4 : 1);
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    // Replay only after the map has completely left the viewport.
    const map = canvas.parentElement!;
    const revealRatio = .94;
    const entrance = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) map.removeAttribute('data-spread');
      else if (entry.intersectionRatio >= revealRatio) map.setAttribute('data-spread', '');
    }, { threshold: [0, revealRatio] });
    entrance.observe(map);
    const resize = new ResizeObserver(schedule);
    resize.observe(canvas);
    resize.observe(section);
    window.addEventListener('scroll', schedule, { passive: true });
    reduced.addEventListener('change', schedule);
    return () => {
      entrance.disconnect();
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      reduced.removeEventListener('change', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <Story id="travel" aria-labelledby="travel-title">
      <div className="scene">
        <span>Coming Soon</span>
        <h2 id="travel-title">공항을 넘어, 여행까지.</h2>
        <p>친구가 지금 어디를 날고 있는지 살펴보고,<br />함께 다녀온 여행을 지도에 남겨보세요.</p>
        <div className="map" aria-hidden="true">
          <div className="keepsakes">
            {keepsakes.map(item => <i key={item} className={`keepsake ${item}`} />)}
          </div>
          <canvas ref={ref} width="1080" height="720" />
        </div>
      </div>
    </Story>
  );
}
