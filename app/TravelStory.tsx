'use client';

import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { landingTitle } from '../src/styles/hero';
// Sampled at 1.5° intervals from Natural Earth 110m land via world-atlas.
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
    width: min(100%, 1240px);
    margin-top: 12px;
  }
  canvas { display: block; margin: auto; width: min(62%, max(340px, 100svh - 270px), 720px); aspect-ratio: 1; }
  .ticket {
    position: absolute;
    width: min(34%, max(300px, 100svh - 265px));
    --entry-x: -38%;
    --entry-y: -50%;
    --twist: -15deg;
    --delay: 0s;
    --period: 5.4s;
    perspective: 850px;
    filter: drop-shadow(0 2px 1px #1c23321a) drop-shadow(0 10px 10px #1c23321f);
    translate: 0 calc((.5 - var(--progress, .5)) * 48px);
  }
  .ticket:nth-of-type(1) { left: 1%; top: 13%; rotate: -12deg; }
  .ticket:nth-of-type(2) { left: 2%; bottom: 13%; rotate: 7deg;
    --entry-y: 65%; --twist: 16deg; --delay: .34s; --period: 6.3s; }
  .ticket:nth-of-type(3) {
    right: 1%; top: 34%; rotate: 11deg;
    --entry-x: 48%; --entry-y: 22%; --twist: 18deg; --delay: .17s; --period: 4.9s;
    translate: 0 calc((var(--progress, .5) - .5) * 54px);
  }
  .paper { display: flex; transform-style: preserve-3d; }
  .paper svg:first-child { width: 71.875%; }
  .paper .stub { width: 28.125%; transform-origin: left center; }
  @media (prefers-reduced-motion: no-preference) {
    .map[data-visible="false"] .ticket { opacity: 0; }
    .map[data-visible="true"] .ticket {
      animation: ticket-arrival 1.15s cubic-bezier(.2,.72,.25,1) var(--delay) both;
    }
    .map[data-visible="true"] .paper {
      animation: ticket-drift var(--period) ease-in-out var(--delay) infinite;
    }
    .map[data-visible="true"] .stub {
      animation: ticket-unfold 1.15s ease-out var(--delay) backwards,
        ticket-tip var(--period) ease-in-out calc(1.15s + var(--delay)) infinite;
    }
    @keyframes ticket-arrival {
      0% { opacity: 0; transform: translate(var(--entry-x), var(--entry-y)) rotate(var(--twist)) scale(.88); }
      42% { opacity: 1; }
      72% { transform: translate(0, 3%) rotate(-1.5deg); }
      100% { opacity: 1; transform: none; }
    }
    @keyframes ticket-unfold {
      from { transform: rotateY(-68deg); }
      55% { transform: rotateY(14deg); }
      80% { transform: rotateY(-9deg); }
      to { transform: rotateY(-3deg); }
    }
    @keyframes ticket-drift {
      0%, 100% { transform: rotateX(3deg) rotateY(-2deg); }
      50% { transform: translateY(-7%) rotateX(-5deg) rotateY(4deg) rotateZ(2deg); }
    }
    @keyframes ticket-tip {
      0%, 100% { transform: rotateY(-3deg); }
      45% { transform: rotateY(-18deg); }
      75% { transform: rotateY(4deg); }
    }
  }
  .ticket svg {
    display: block;
    width: 100%;
    fill: #202127;
    font: 500 15px 'Sandeul Pretendard', sans-serif;
    font-variant-numeric: tabular-nums;
  }
  .ticket .heading { font-size: 17px; font-weight: 750; letter-spacing: 1.3px; }
  .ticket .label { fill: #54565d; font-size: 12px; letter-spacing: .5px; }
  .ticket .value { font-size: 30px; font-weight: 750; }
  .ticket .destination { font-size: 23px; font-weight: 700; letter-spacing: .6px; }
  @media (max-width: 850px) {
    .ticket { width: 31%; }
    .ticket:nth-of-type(2) { left: 2%; }
  }
  @media (max-width: 690px) {
    .map { margin-block: 60px 56px; }
    canvas { width: min(100%, max(260px, 100svh - 370px)); }
    .ticket { width: min(46%, 218px); }
    .ticket:nth-of-type(1) { top: -5%; rotate: -7deg; translate: 0 calc((.5 - var(--progress, .5)) * 24px); }
    .ticket:nth-of-type(2) { bottom: -3%; }
    .ticket:nth-of-type(3) { top: 85%; rotate: 6deg; }
  }
  @media (max-width: 540px) {
    h2 { font-size: min(8vw, 32px); }
    p { font-size: min(4vw, 16px); }

  }
`;

const rad = Math.PI / 180;
function vector([lon, lat]: number[]) {
  return [Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad),
    Math.cos(lat * rad) * Math.cos(lon * rad)];
}
const dots = land.map(vector);
const origin = vector([126.45, 37.46]);
const routes = [
  { code: 'CDG', date: '14 MAY', city: 'Paris', flight: 'SD201', gate: '32', seat: '12A', time: '10:40', target: vector([2.55, 49]) },
  { code: 'SIN', date: '28 JUN', city: 'Singapore', flight: 'SD615', gate: '18', seat: '08F', time: '16:15', target: vector([103.99, 1.36]) },
  { code: 'SYD', date: '09 OCT', city: 'Sydney', flight: 'SD903', gate: '27', seat: '23K', time: '19:30', target: vector([151.18, -33.94]) },
] as const;
const blue = '#3182f6';

function draw(ctx: CanvasRenderingContext2D, progress: number) {
  const scale = ctx.canvas.width / 640;
  ctx.setTransform(scale, 0, 0, scale, 320 * scale, 320 * scale);
  ctx.clearRect(-320, -320, 640, 640);
  const angle = (76 + progress * 25) * rad;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  const tilt = 16 * rad;
  function project([x, y, z]: number[]) {
    const depth = x * sin + z * cos;
    return [(x * cos - z * sin) * 270, (depth * Math.sin(tilt) - y * Math.cos(tilt)) * 270,
      depth * Math.cos(tilt) + y * Math.sin(tilt)];
  }
  function circle(x: number, y: number, radius: number, color: string) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  }
  const ocean = ctx.createRadialGradient(-70, -90, 50, 0, 0, 270);
  ocean.addColorStop(0, '#fff');
  ocean.addColorStop(.8, '#f4f8fc');
  ocean.addColorStop(1, '#e6eef8');
  ctx.beginPath();
  ctx.arc(0, 0, 270, 0, Math.PI * 2);
  ctx.fillStyle = ocean;
  ctx.shadowColor = '#7799c426';
  ctx.shadowBlur = 32 * scale;
  ctx.shadowOffsetY = 12 * scale;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.beginPath();
  for (const point of dots) {
    const [x, y, depth] = project(point);
    if (depth <= 0) continue;
    const radius = 2.3 * Math.sqrt(depth);
    ctx.moveTo(x + radius, y);
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
  }
  ctx.fillStyle = '#bccbdd';
  ctx.fill();

  const [sx, sy] = project(origin);
  routes.forEach(({ target }, index) => {
    const [ex, ey, depth] = project(target);
    if (depth < 0) return;
    const end = Math.min(1, Math.max(0, progress * 2 - index * .5));
    const cx = (sx + ex) / 2 + (ey - sy) * .35;
    const cy = (sy + ey) / 2 - Math.abs(ex - sx) * .46;
    const ax = sx + (cx - sx) * end, ay = sy + (cy - sy) * end;
    const bx = cx + (ex - cx) * end, by = cy + (ey - cy) * end;
    const x = ax + (bx - ax) * end, y = ay + (by - ay) * end;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(ax, ay, x, y);
    ctx.strokeStyle = blue;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.setLineDash([3, 7]);
    ctx.stroke();
    ctx.setLineDash([]);
    if (end === 1) {
      circle(x, y, 9, 'white');
      circle(x, y, 6, blue);
    } else if (end > 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(by - ay, bx - ax));
      ctx.fillStyle = blue;
      ctx.fill(new Path2D('M18 0 Q17 -3 12 -3 L4 -3 -6 -16 -10 -16 -4 -3 -12 -2 -16 -7 -18 -7 -16 0 -18 7 -16 7 -12 2 -4 3 -10 16 -6 16 4 3 12 3 Q17 3 18 0'));
      ctx.restore();
    }
  });
  circle(sx, sy, 20, '#3182f628');
  circle(sx, sy, 12, 'white');
  circle(sx, sy, 8, blue);
}

export default function TravelStory() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const section = canvas.closest('section')!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    function render() {
      frame = 0;
      const { top, width, bottom } = canvas.getBoundingClientRect();
      if (bottom < 0 || top > innerHeight) return;
      const size = Math.round(width * Math.min(devicePixelRatio, 2));
      if (canvas.width !== size) canvas.width = canvas.height = size;
      const bounds = section.getBoundingClientRect();
      const travel = bounds.height - section.firstElementChild!.clientHeight;
      const progress = reduced.matches ? 1 : Math.min(1, Math.max(0,
        (innerHeight * .35 - bounds.top) / (innerHeight * .35 + travel)
      ));
      section.style.setProperty('--progress', String(progress));
      draw(ctx!, progress);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    const map = canvas.parentElement!;
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) map.dataset.visible = 'false';
      else if (entry.intersectionRatio >= .12) map.dataset.visible = 'true';
    }, { threshold: [0, .12] });
    visibility.observe(map);
    const resize = new ResizeObserver(schedule);
    resize.observe(canvas);
    resize.observe(section);
    window.addEventListener('scroll', schedule, { passive: true });
    reduced.addEventListener('change', schedule);
    return () => {
      visibility.disconnect();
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
        <p>친구가 지금 어디를 날고 있는지 살펴보고,<br />함께 다녀온 여행을 지구본에 남겨보세요.</p>
        <div className="map" aria-hidden="true">
          <canvas ref={ref} width="640" height="640" />
          {routes.map(route => <BoardingPass key={route.code} {...route} />)}
        </div>
      </div>
    </Story>
  );
}

// Decorative print, independent of any passenger or booking data.
const printedBars = Array.from({ length: 36 }, (_, row) => {
  const bits = (Math.imul(row + 1, 0x9e3779b1) >>> 12) | 0x80001;
  return Array.from({ length: 20 }, (_, col) =>
    bits & (1 << col) ? `M${col * 2} ${row * 3}h2v3h-2Z` : ''
  ).join('');
}).join('');

function BoardingPass({ code, city, date, flight, gate, seat, time }: typeof routes[number]) {
  const fields = [
    ['FLIGHT', flight, 82], ['BOARDING', time, 236],
    ['GATE', gate.padStart(3, '0'), 382], ['SEAT', seat, 478],
  ] as const;
  return (
    <div className="ticket">
      <div className="paper">
        <svg viewBox="0 0 575 232">
          <defs>
            <linearGradient id={`paper-${code}`} x2="1" y2="0">
              <stop stopColor="#fafafc" />
              <stop offset=".65" stopColor="#f3f3f6" />
              <stop offset=".96" stopColor="#ececf0" />
              <stop offset="1" stopColor="#e1e2e7" />
            </linearGradient>
          </defs>
          <path d="M575 1H14Q1 1 1 14V218Q1 231 14 231H575"
            stroke="#dedfe4" fill={`url(#paper-${code})`} />
          <path d="M575 1V231" stroke="#a3a5ae" strokeWidth="1.6" strokeDasharray="5 4" />
          <text x="24" y="32" className="heading">탑승권 / BOARDING PASS</text>
          <g transform="translate(24 52)">
            <path d={printedBars} />
            <path d="M0 -4H40M0 112H40" stroke="#202127" strokeWidth="5" />
          </g>
          {fields.map(([label, value, x]) => (
            <g key={label} transform={`translate(${x} 0)`}>
              <text className="label" y="59">{label}</text>
              <text className="value" y="90">{value}</text>
            </g>
          ))}
          <g className="label">
            <text x="83" y="120">FROM</text>
            <text x="83" y="141">TO</text>
            <text x="83" y="162">DATE</text>
            <text x="383" y="120">CLASS</text>
            <text x="383" y="141">ZONE</text>
          </g>
          <text x="155" y="120">ICN / SEOUL INCHEON</text>
          <text x="155" y="141">{code} / {city.toUpperCase()}</text>
          <text x="155" y="162">{date} 2026</text>
          <text x="453" y="120">ECONOMY</text>
          <text x="453" y="141">03</text>
          <text x="82" y="205" className="destination">SEOUL → {city.toUpperCase()}</text>
        </svg>
        <svg className="stub" viewBox="575 0 225 232">
          <path d="M575 1H786Q799 1 799 14V218Q799 231 786 231H575" fill="#fafafc" stroke="#dedfe4" />
          <path d="M575 1V231" stroke="#a3a5ae" strokeWidth="1.6" strokeDasharray="5 4" />
          <g transform="translate(597 0)">
            <text y="32" className="heading">ICN → {code}</text>
            <text y="59" className="label">CLASS</text>
            <text x="94" y="59" className="label">SEAT</text>
            <text y="90" className="value">Y</text>
            <text x="94" y="90" className="value">{seat}</text>
            {fields.slice(0, 3).map(([label, value], index) => (
              <g key={label} transform={`translate(0 ${120 + index * 21})`}>
                <text className="label">{label}</text>
                <text x="94">{value}</text>
              </g>
            ))}
            <text y="204" fontWeight="700">{date} 2026</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
