'use client';

import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { withBasePath } from '../src/site-path';
import { landingTitle } from '../src/styles/hero';

const Track = styled.div`
  height: calc(100svh - 60px + 190svh);
  margin-block: 60px 0;
  scroll-margin-top: 60px;
`;

// 위쪽 기능 소개(PhoneStory)와 같은 구성: 가운데 제목, 그 아래 한 장면.
const Scene = styled.section`
  position: sticky;
  top: 60px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  overflow: clip;
  height: calc(100svh - 60px);
  padding-top: clamp(8px, 2svh, 20px);
  font-family: 'Sandeul Pretendard', Pretendard, sans-serif;
  color: var(--ink);

  .intro { position: relative; z-index: 1; display: grid; padding-inline: 20px; text-align: center; }
  .label { margin-bottom: 8px; color: var(--blue); font-size: 16px; font-weight: 600; }
  .passage { grid-area: 2 / 1; visibility: hidden; opacity: 0; }
  h2 { ${landingTitle} font-family: inherit; margin: 0 0 12px; text-wrap: balance; }
  p { margin: 0; color: var(--ink2); font-size: 17px; line-height: 1.7; }
  &:not([data-step='1']) .passage:nth-of-type(1), &[data-step='1'] .passage:nth-of-type(2) { visibility: visible; opacity: 1; transition: opacity 240ms ease-out; }

  svg { display: block; width: 100%; height: 100%; min-height: 0; overflow: visible; }
  .land { mask-image: linear-gradient(transparent 14%, #000 40%), radial-gradient(closest-side, #000 30%, transparent 88%); mask-composite: intersect; }
  text { fill: var(--ink); font-size: 17px; font-weight: 600; text-anchor: middle; font-variant-numeric: tabular-nums; paint-order: stroke; stroke: #fff; stroke-width: 5px; stroke-linejoin: round; }
  .air, .trail { fill: none; stroke: var(--blue); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
  .eta:nth-last-child(2) { text-anchor: start; }
  .ground { fill: none; stroke: #b4bfcc; stroke-width: 2; stroke-dasharray: 1 7; stroke-linecap: round; }
  .flights, .eta { transition: opacity 260ms ease-out; }
  &[data-landed] :is(.flights, .eta) { opacity: 0; }
  .trail { opacity: 0; }
  &[data-step='1'] .trail { opacity: 1; }
  .shade { fill: #1d2b41; opacity: .16; }
  .stem { stroke: #4e5968; stroke-width: 2.5; stroke-linecap: round; }
  .ball { fill: var(--blue); }
  .pin > g { transform: translateY(-46px); opacity: 0; transition: transform 160ms ease-in, opacity 120ms; }
  .pin[data-on] > g { transform: none; opacity: 1; transition: transform 420ms cubic-bezier(.3, 1.5, .5, 1), opacity 100ms; }

  @media (max-width: 767px) {
    p { font-size: 16px; }
    svg { scale: 1.16; transform-origin: top; translate: 0 7svh; }
    .land { mask-image: linear-gradient(transparent 14%, #000 34%, #000 70%, transparent 84%); }
    .eta:nth-last-child(2) { text-anchor: middle; }
    text { font-size: 22px; stroke-width: 6px; }
    .pin .ball { r: 11px; }
  }
  @media (max-height: 560px) {
    h2 { margin: 0; font-size: 24px; line-height: 1.3; }
    .label { margin: 0; font-size: 13px; }
    p { font-size: 14px; line-height: 1.5; }
  }
  @media (prefers-reduced-motion: reduce) {
    .pin > g, .pin[data-on] > g, .passage, .flights, .eta { transition: none !important; }
  }
`;

type Point = readonly [number, number];
const RAD = Math.PI / 180;
const TILT = 48 * RAD;
const DEPTH = 1500;

// 경위도를 평면 지도 위 좌표로 옮긴다.
function ground(lon: number, lat: number): Point {
  return [800 + (lon - 126.45) * 18, 972 - Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2)) / RAD * 18];
}
// 평면 좌표와 높이를 비스듬히 눕힌 화면 좌표로 옮긴다. travel-map.svg도 같은 식으로 만들었다.
function tilt([x, y]: Point, height = 0): Point {
  const dy = y - 330;
  const scale = DEPTH / (DEPTH - dy * Math.sin(TILT) - height * Math.cos(TILT));
  const round = (value: number) => Math.round(value * 10) / 10;
  return [round((x - 900) * scale), round((dy * Math.cos(TILT) - height * Math.sin(TILT)) * scale)];
}
const mix = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (t: number) => t * t * (3 - 2 * t);
const arc = (t: number, peak: number) => 4 * peak * t * (1 - t);
const steps = Array.from({ length: 41 }, (_, index) => index / 40);
const line = (points: Point[]) => `M${points.map(point => point.join(' ')).join('L')}`;

const home = ground(126.45, 37.46);
// 소개용 예시다. 비행시간은 인천 출발 기준의 대략적인 값이다.
const flights = [
  { face: 'breeze', size: [92, 65], city: '삿포로', to: ground(141.35, 43.06), peak: 84, minutes: 160, lead: .4 },
  { face: 'bag-tag', size: [64, 72], city: '도쿄', to: ground(139.8, 35.6), peak: 34, minutes: 140, lead: .26 },
  { face: 'boarding-pass', size: [86, 62], city: '타이베이', to: ground(121.5, 25.05), peak: 84, minutes: 150, lead: .36 },
].map(flight => ({
  ...flight,
  air: line(steps.map(t => tilt(mix(home, flight.to, t), arc(t, flight.peak)))),
  shadow: line([tilt(home), tilt(flight.to)]),
}));
const visits = ([
  ['삿포로', 141.35, 43.06], ['도쿄', 139.8, 35.6], ['오사카', 135.5, 34.69], ['제주', 126.53, 33.4],
  ['상하이', 121.5, 31.2], ['타이베이', 121.5, 25.05], ['오키나와', 127.7, 26.3],
] as const).map(([city, lon, lat]) => ({ city, at: ground(lon, lat) }));
const trail = line(visits.map(({ at }) => tilt(at)));

// 스크롤 구간: 비행 → 세 친구가 첫 도시로 모임 → 함께 도시를 옮겨 다님
const LAND = .46, GATHER = .56, END = .95;

function timeLeft(city: string, minutes: number) {
  if (minutes < 1) return `${city} 도착`;
  const hours = Math.floor(minutes / 60);
  return `${city}까지 ${hours ? `${hours}시간 ` : ''}${minutes % 60 ? `${minutes % 60}분` : ''}`.trim();
}

export default function TravelStory() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = track.current!;
    const scene = container.firstElementChild as HTMLElement;
    const all = (selector: string) => [...scene.querySelectorAll<SVGElement>(selector)];
    const friends = all('.friend'), shades = all('.friend-shade'), airs = all('.air'), etas = all('.eta'), pins = all('.pin');
    const trailLine = scene.querySelector<SVGPathElement>('.trail')!;
    // 핀 사이 거리가 달라도 선 끝이 친구들과 함께 움직이도록 구간 길이를 미리 잰다.
    const spots = visits.map(({ at }) => tilt(at));
    const lengths = spots.map((spot, index) => index ? Math.hypot(spot[0] - spots[index - 1][0], spot[1] - spots[index - 1][1]) : 0);
    const total = lengths.reduce((sum, length) => sum + length, 0);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 767px)');
    let frame = 0, shown = -1;

    function place(index: number, at: Point, height: number, scale: number, lean: number) {
      const [x, y] = tilt(at, height), [sx, sy] = tilt(at);
      const size = scale * (compact.matches ? 1.15 : 1);
      friends[index].setAttribute('transform', `translate(${x} ${y}) rotate(${lean}) scale(${size})`);
      shades[index].setAttribute('transform', `translate(${sx} ${sy}) scale(${size * (1 - height / 400)})`);
      // 도쿄행은 삿포로행 바로 아래를 날아서 글자를 오른쪽에, 좁은 화면에서는 아래에 둔다.
      const [width, tall] = flights[index].size;
      if (index === 1 && compact.matches) return [x, y + 30] as const;
      return index === 1 ? [x + width * size / 2 + 10, y - tall * size * .4] as const : [x, y - tall * size - 12] as const;
    }
    function draw(progress: number) {
      const step = progress < LAND + (GATHER - LAND) * .7 ? '0' : '1';
      scene.dataset.step = step;
      const gather = smooth(clamp((progress - LAND) / (GATHER - LAND)));
      scene.toggleAttribute('data-landed', gather > 0);
      const tour = clamp((progress - GATHER) / (END - GATHER)) * (visits.length - 1);
      const leg = Math.min(visits.length - 2, Math.floor(tour));
      const move = smooth(clamp((tour - leg - .2) / .8));
      const spread = compact.matches ? 60 : 62;

      flights.forEach(({ to, peak, city, minutes, lead }, index) => {
        const t = lead + (1 - lead) * clamp(progress / (LAND - .04 + index * .02));
        airs[index].setAttribute('stroke-dasharray', `${t} 2`);
        let label: readonly [number, number];
        if (!gather) {
          label = place(index, mix(home, to, t), arc(t, peak), 1, (t - .5) * (index === 2 ? -14 : 14));
        } else {
          // 핀 앞쪽에 나란히 세운다. 모일 때 엇갈리지 않게 동쪽에서 온 친구가 오른쪽에 선다. 좁은 화면에서는 왼쪽 끝에서 잘리지 않게 당긴다.
          const beside = (spot: Point): Point => [Math.max(spot[0], compact.matches ? 750 : 0) + (1 - index) * spread, Math.min(spot[1] + 92, 572)];
          const here = mix(beside(visits[leg].at), beside(visits[leg + 1].at), move);
          const hop = Math.max(0, arc(clamp(move * 1.2 - index * .1), 46));
          label = place(index, mix(to, here, gather), gather < 1 ? arc(gather, index === 2 ? 90 : 12) : hop, 1 - gather * .28, 0);
        }
        etas[index].setAttribute('x', String(label[0]));
        etas[index].setAttribute('y', String(label[1]));
        etas[index].textContent = timeLeft(city, Math.round(minutes * (1 - t)));
      });

      const reached = step === '0' ? -1 : leg + (move > .92 ? 1 : 0);
      pins.forEach((pin, index) => pin.toggleAttribute('data-on', index <= reached));
      const walked = lengths.slice(0, leg + 1).reduce((sum, length) => sum + length, 0) + lengths[leg + 1] * move;
      trailLine.setAttribute('stroke-dasharray', `${gather < 1 ? 0 : walked / total} 2`);
      trailLine.style.visibility = gather < 1 ? 'hidden' : '';
    }
    function target() {
      const distance = container.clientHeight - scene.clientHeight;
      // 장면이 화면에 들어올 때부터 조금씩 날기 시작한다.
      const early = innerHeight * .45;
      return clamp((60 + early - container.getBoundingClientRect().top) / (distance + early));
    }
    function tick() {
      frame = 0;
      const next = target();
      if (reduced.matches) { draw(shown = next < .5 ? .28 : 1); return; }
      shown = shown < 0 || Math.abs(next - shown) < .0004 ? next : shown + (next - shown) * .16;
      draw(shown);
      if (shown !== next) frame = requestAnimationFrame(tick);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(tick); }
    const resize = new ResizeObserver(schedule);
    resize.observe(container);
    addEventListener('scroll', schedule, { passive: true });
    return () => {
      resize.disconnect();
      removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Track ref={track} id="travel">
      <Scene aria-label="준비 중인 여행 기능 소개">
        <div className="intro">
          <span className="label">Coming Soon</span>
          <div className="passage">
            <h2>친구가 어디쯤 날고 있는지 보세요</h2>
            <p>출발부터 도착까지 지도에서 함께 따라가요.</p>
          </div>
          <div className="passage">
            <h2>함께 다녀온 여행을 지도에 남겨보세요</h2>
            <p>새로운 도시에 갈 때마다 핀이 하나씩 꽂혀요.</p>
          </div>
        </div>
        <svg viewBox="-340 -285 660 490" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
          <image className="land" href={withBasePath('/assets/travel-map.svg')} x="-900" y="-420" width="1800" height="840" />
          <g className="flights">
            {flights.map(({ city, shadow }) => <path key={city} className="ground" d={shadow} />)}
            {flights.map(({ city, air, lead }) => <path key={city} className="air" d={air} pathLength="1" strokeDasharray={`${lead} 2`} />)}
            <circle cx={tilt(home)[0]} cy={tilt(home)[1]} r="7" fill="#fff" stroke="#3182f6" strokeWidth="4" />
          </g>
          <path className="trail" d={trail} pathLength="1" strokeDasharray="0 2" />
          {flights.map(({ face }) => <ellipse key={face} className="shade friend-shade" rx="26" ry="8" />)}
          {visits.map(({ city, at }) => (
            <g key={city} className="pin" transform={`translate(${tilt(at).join(' ')})`}>
              <g>
                <ellipse className="shade" rx="8" ry="4" />
                <path className="stem" d="M0 0V-34" />
                <circle className="ball" cy="-40" r="9" />
                <text y="-60">{city}</text>
              </g>
            </g>
          ))}
          {flights.map(({ face, size: [width, height] }) => (
            <g key={face} className="friend">
              <image href={withBasePath(`/brand/${face}.webp`)} x={-width / 2} y={-height} width={width} height={height} />
            </g>
          ))}
          {flights.map(({ city }) => <text key={city} className="eta" />)}
        </svg>
      </Scene>
    </Track>
  );
}
