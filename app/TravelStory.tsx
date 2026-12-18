'use client';

import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { withBasePath } from '../src/site-path';
import { landingTitle } from '../src/styles/hero';

const Story = styled.section`
  scroll-margin-top: -60px;
  font-family: 'Sandeul Pretendard', Pretendard, sans-serif;
  .scene {
    box-sizing: border-box;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: clamp(20px, 3.6svh, 36px);
    padding-block: 32px;
  }
  @media (min-height: 620px) and (prefers-reduced-motion: no-preference) {
    min-height: 210svh;
    .scene { position: sticky; top: 0; }
  }
  .intro { text-align: center; }
  h2 { ${landingTitle} font-family: inherit; margin: 0 0 8px; }
  p { color: var(--ink2); font-size: 18px; line-height: 1.65; margin: 0; }
  .map {
    position: relative;
    overflow: hidden;
    height: clamp(360px, 100svh - 270px, 640px);
    border-radius: 32px;
    background: #dceaf6;
  }
  svg { display: block; width: 100%; height: 100%; }

  .city { fill: #5b7189; font-size: 13px; font-weight: 500; paint-order: stroke; stroke: #f8fbfd; stroke-width: 3px; stroke-linejoin: round; }
  .home { fill: #1b64da; font-size: 14px; font-weight: 700; }
  .planned { fill: none; stroke: #3182f6; stroke-opacity: .28; stroke-width: 2; }
  .flown { fill: none; stroke: #3182f6; stroke-width: 3; stroke-linecap: round; }
  .tag rect { fill: #fff; }
  .tag .name { fill: #191f28; font-size: 15px; font-weight: 700; }
  .tag .state { fill: #5a6878; font-size: 13px; font-weight: 500; }
  .tag { filter: drop-shadow(0 5px 10px rgb(28 62 99 / 16%)); }

  .stamp { mix-blend-mode: multiply; }
  .stamp > g { transition: opacity 120ms linear, transform 260ms cubic-bezier(.2, .9, .25, 1); }
  .stamp:not([data-on]) > g { opacity: 0; transform: scale(1.55); }
  .stamp text { text-anchor: middle; fill: currentColor; }
  .stamp .place { font-size: 19px; font-weight: 800; letter-spacing: -.02em; }
  .stamp .when { font: 600 11px Outfit, sans-serif; letter-spacing: .04em; }
  .stamp .edge { fill: none; stroke: currentColor; }

  @media (max-width: 800px) {
    .map { border-radius: 24px; height: clamp(340px, 100svh - 290px, 560px); }
    /* 삿포로와 괌 항로까지 보이도록 지도를 왼쪽으로 조금 민다. */
    svg { width: calc(100% + 64px); margin-left: -64px; }
    .city, .wide { display: none; }
    p { font-size: min(4.1vw, 17px); }
  }
  @media (max-width: 540px) {
    h2 { font-size: min(8vw, 32px); }
  }
`;

// travel-map.svg와 같은 메르카토르 투영: 동경 126도가 x=660, 1도는 12단위.
const RAD = Math.PI / 180;
function project(lon: number, lat: number) {
  // 날짜변경선 너머는 지도 오른쪽으로 잇는다. 서버와 브라우저의 값이 같도록 반올림한다.
  const x = 660 + ((lon < -30 ? lon + 360 : lon) - 126) * 12;
  const y = 648 - Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2)) / RAD * 12;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// 두 도시를 잇는 최단 항로(대권)를 잘게 나눈 뒤 투영한다.
function route(from: number[], to: number[]) {
  const vector = ([lon, lat]: number[]) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
  const a = vector(from), b = vector(to);
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  return Array.from({ length: 65 }, (_, i) => {
    const t = i / 64;
    const [x, y, z] = a.map((value, axis) => (Math.sin((1 - t) * angle) * value + Math.sin(t * angle) * b[axis]) / Math.sin(angle));
    return project(Math.atan2(y, x) / RAD, Math.asin(z) / RAD);
  });
}
const line = (points: number[][]) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');

const incheon = [126.45, 37.46], paris = [2.55, 49.01], guam = [144.8, 13.48], cebu = [123.98, 10.31], honolulu = [-157.92, 21.32];
// 소개용 예시. 이름과 일정은 실제 사용자 정보가 아니다.
const friends = [
  { name: '하은', face: 'breeze', state: '파리에서 돌아오는 중', points: route(paris, incheon), from: .8, to: .93, tag: [-92, 24], narrowTag: [-58, 24], width: 190 },
  { name: '서준', face: 'bag-tag', state: '괌까지 1시간 50분', points: route(incheon, guam), from: .3, to: .68, tag: [20, -64], narrowTag: [-110, 22], width: 170 },
  { name: '민지', face: 'boarding-pass', state: '세부 가는 중', points: route(incheon, cebu), from: .28, to: .74, tag: [-166, -14], narrowTag: [22, 60], width: 140 },
  { name: '지우', face: 'breeze', state: '호놀룰루까지 5시간', points: route(incheon, honolulu), from: .2, to: .5, tag: [-80, -72], narrowTag: [0, 0], width: 182, wide: true },
].map(friend => ({ ...friend, path: line(friend.points) }));

const cities = [
  ['상하이', 121.5, 31.2], ['도쿄', 139.8, 35.6], ['방콕', 100.5, 13.7], ['하노이', 105.8, 21], ['시안', 108.9, 34.3],
] as const;

const stamps = [
  { place: '오사카', when: '2026.04.11', at: [135.4, 33.2], shape: 'round', color: '#c43d4b', tilt: -12, show: .3 },
  { place: '타이베이', when: '2026.06.20', at: [119.6, 24.6], shape: 'oval', color: '#17735f', tilt: 9, show: .47 },
  { place: '삿포로', when: '2026.02.07', at: [142, 43.2], shape: 'box', color: '#2459b8', tilt: 7, show: .64 },
  { place: '다낭', when: '2025.12.24', at: [106.6, 16.3], shape: 'round', color: '#7a4aa6', tilt: -8, show: .78 },
] as const;

const edges = {
  round: <><circle className="edge" r="43" strokeWidth="2.6" /><circle className="edge" r="37.5" strokeWidth="1" /></>,
  oval: <><ellipse className="edge" rx="55" ry="36" strokeWidth="2.6" /><ellipse className="edge" rx="49.5" ry="30.5" strokeWidth="1" /></>,
  box: <><rect className="edge" x="-47" y="-33" width="94" height="66" rx="7" strokeWidth="2.6" /><path className="edge" d="M-47 13H47" strokeWidth="1" /></>,
};
const PLANE = 'M18 0Q17-3 12-3L4-3-6-16-10-16-4-3-12-2-16-7-18-7-16 0-18 7-16 7-12 2-4 3-10 16-6 16 4 3 12 3Q17 3 18 0Z';

export default function TravelStory() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const scene = section.firstElementChild as HTMLElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const flights = friends.map((_, index) => {
      const group = section.querySelector(`[data-flight="${index}"]`)!;
      const planned = group.querySelector<SVGPathElement>('.planned')!;
      return {
        planned,
        length: planned.getTotalLength(),
        flown: group.querySelector<SVGPathElement>('.flown')!,
        plane: group.querySelector('.plane')!,
        tag: group.querySelector('.tag')!,
      };
    });
    const marks = [...section.querySelectorAll('.stamp')];
    let frame = 0;

    function render() {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      const travel = bounds.height - scene.offsetHeight;
      const progress = reduced.matches || travel < 1 ? 1
        : Math.min(1, Math.max(0, (innerHeight * .4 - bounds.top) / (innerHeight * .4 + travel)));
      const narrow = scene.clientWidth <= 800;
      flights.forEach(({ planned, length, flown, plane, tag }, index) => {
        const { from, to } = friends[index];
        const [dx, dy] = narrow ? friends[index].narrowTag : friends[index].tag;
        const distance = (from + (to - from) * progress) * length;
        const { x, y } = planned.getPointAtLength(distance);
        const ahead = planned.getPointAtLength(distance + 2);
        const heading = Math.atan2(ahead.y - y, ahead.x - x) / RAD;
        flown.setAttribute('stroke-dasharray', `${distance} ${length}`);
        plane.setAttribute('transform', `translate(${x} ${y}) rotate(${heading}) scale(1.15)`);
        tag.setAttribute('transform', `translate(${x + dx} ${y + dy})`);
      });
      marks.forEach((mark, index) => mark.toggleAttribute('data-on', progress >= stamps[index].show));
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const resize = new ResizeObserver(schedule);
    resize.observe(section);
    addEventListener('scroll', schedule, { passive: true });
    reduced.addEventListener('change', schedule);
    return () => {
      resize.disconnect();
      removeEventListener('scroll', schedule);
      reduced.removeEventListener('change', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  const [homeX, homeY] = project(126.45, 37.46);
  return (
    <Story ref={ref} id="travel" aria-labelledby="travel-title">
      <div className="scene landing-grid">
        <div className="intro">
          <h2 id="travel-title">공항을 넘어, 여행까지.</h2>
          <p>친구가 지금 어디를 날고 있는지 살펴보고, 함께 다녀온 여행을 지도에 남기는 기능을 준비하고 있어요.</p>
        </div>
        <div className="map">
          <svg viewBox="0 0 1320 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="인천을 오가는 친구들의 비행기와 오사카, 타이베이, 삿포로, 다낭 여행 도장이 찍힌 지도 예시">
            <image href={withBasePath('/assets/travel-map.svg')} width="1320" height="640" />
            {cities.map(([name, lon, lat]) => {
              const [x, y] = project(lon, lat);
              return <g key={name} className="city"><circle cx={x} cy={y} r="2.5" stroke="none" /><text x={x + 8} y={y + 4.5}>{name}</text></g>;
            })}
            {stamps.map(({ place, when, at, shape, color, tilt }) => {
              const [x, y] = project(at[0], at[1]);
              return (
                <g key={place} className={`stamp${at[0] < 110 ? ' wide' : ''}`} transform={`translate(${x} ${y}) rotate(${tilt})`} color={color}>
                  <g>{edges[shape]}<text className="place" y={shape === 'box' ? -2 : 3}>{place}</text><text className="when" y={shape === 'box' ? 27 : 19}>{when}</text></g>
                </g>
              );
            })}
            <circle cx={homeX} cy={homeY} r="13" fill="#3182f6" fillOpacity=".2" />
            <circle cx={homeX} cy={homeY} r="6" fill="#3182f6" stroke="#fff" strokeWidth="2.5" />
            <text className="city home" style={{ display: 'inline' }} x={homeX + 14} y={homeY - 9}>인천</text>
            {friends.map(({ name, face, state, path, points, from, tag, width, wide }, index) => {
              const [x, y] = points[Math.round(from * 64)];
              return (
                <g key={name} data-flight={index} className={wide ? 'wide' : undefined}>
                  <path className="planned" d={path} />
                  <path className="flown" d={path} strokeDasharray="0 9999" />
                  <path className="plane" d={PLANE} fill="#1b64da" stroke="#fff" strokeWidth="3" paintOrder="stroke" transform={`translate(${x} ${y})`} />
                  <g className="tag" transform={`translate(${x + tag[0]} ${y + tag[1]})`}>
                    <rect width={width} height="50" rx="25" />
                    <circle cx="25" cy="25" r="20" fill="#e6f0fb" />
                    <image href={withBasePath(`/brand/${face}.webp`)} x="10" y="10" width="30" height="30" />
                    <text className="name" x="53" y="22">{name}</text>
                    <text className="state" x="53" y="39">{state}</text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </Story>
  );
}
