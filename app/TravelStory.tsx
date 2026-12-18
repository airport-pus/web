'use client';

import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { withBasePath } from '../src/site-path';

const Story = styled.section`
  scroll-margin-top: -60px;
  font-family: 'Sandeul Pretendard', Pretendard, sans-serif;
  color: #fff;
  background: #0d469f;
  .scene { position: relative; isolation: isolate; overflow: clip; height: 100svh; min-height: 600px; }
  @media (prefers-reduced-motion: no-preference) and (min-height: 600px) {
    height: 260svh;
    .scene { position: sticky; top: 0; }
  }
  .map { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; overflow: visible; }

  .copy { padding-top: clamp(84px, 13svh, 140px); }
  h2 { color: inherit; font-size: clamp(40px, 4.6vw, 68px); font-weight: 800; line-height: 1.16; letter-spacing: -.035em; }
  ol { list-style: none; margin: clamp(24px, 5svh, 52px) 0 0; padding: 0; }
  li { margin-bottom: 18px; font-size: 18px; line-height: 1.5; opacity: .6; transition: opacity 300ms ease-out; }
  li strong { display: block; font-size: 22px; font-weight: 700; }
  li[data-on] { opacity: 1; }
  .soon { margin: clamp(20px, 4svh, 36px) 0 0; font-size: 15px; color: #d3e3fb; }

  .ahead { fill: none; stroke: #fff; stroke-opacity: .5; stroke-width: 1.8; stroke-dasharray: 2 7; stroke-linecap: round; }
  .flown { fill: none; stroke: #fff; stroke-width: 2.4; stroke-linecap: round; }
  .flight { transition: opacity 320ms ease-out; }
  .who { font-size: 17px; font-weight: 700; fill: #fff; }
  .where { font-size: 15px; font-weight: 500; fill: #e2edfd; }
  .home { fill: #fff; font-size: 17px; font-weight: 700; }
  .halo { paint-order: stroke; stroke: #0d469f; stroke-width: 5px; stroke-linejoin: round; stroke-opacity: .75; }
  .tag, .plane, .goal { transition: opacity 220ms ease-out; }
  [data-view='trips'] .flight { opacity: .2; }
  [data-view='trips'] :is(.tag, .plane, .goal) { opacity: 0; }

  .stamp > g { transition: opacity 90ms linear, transform 230ms cubic-bezier(.2, .9, .25, 1); }
  .stamp:not([data-on]) > g { opacity: 0; transform: scale(1.4); }
  .stamp text { text-anchor: middle; fill: #fff; }
  .stamp .name { font-size: 27px; font-weight: 800; letter-spacing: -.03em; }
  .stamp .when { font: 500 14.5px Outfit, sans-serif; letter-spacing: .03em; }
  .edge { fill: none; stroke: #fff; }

  @media (max-width: 800px) {
    /* 글은 북쪽 땅 위에, 항로는 아래쪽 절반에 오도록 지도를 옮긴다. */
    .map { inset: auto auto -7vw -103vw; width: 240vw; height: 150vw; }
    .copy { padding-top: 64px; }
    h2 { font-size: clamp(34px, 10.4vw, 52px); }
    ol { margin-top: 18px; }
    li { margin-bottom: 10px; font-size: 15px; }
    li strong { font-size: 17px; }
    .soon { margin-top: 12px; font-size: 13px; }
    .wide { display: none; }
    .who, .home { font-size: 24px; }
    .where { font-size: 21px; }
    .ahead { stroke-width: 2.6; }
    .flown { stroke-width: 3.6; }
  }
  @media (min-width: 801px) and (max-height: 700px) {
    ol { margin-top: 18px; }
    li { margin-bottom: 8px; }
  }
`;

// travel-map.svg와 같은 메르카토르 투영: 인천이 x=800, 1도는 18단위.
const RAD = Math.PI / 180;
function project([lon, lat]: readonly number[]) {
  const x = 800 + (lon - 126.45) * 18;
  const y = 972 - Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2)) / RAD * 18;
  // 서버와 브라우저의 값이 같도록 반올림한다.
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}
const incheon = [126.45, 37.46];

// 소개용 예시. 이름과 일정은 실제 사용자 정보가 아니다.
const friends = [
  { name: '서준', face: 'bag-tag', state: '괌까지 1시간 50분', to: [144.8, 13.48], bend: [90, -70], start: .3, end: .66, tag: [26, -34], small: [-64, -92] },
  { name: '민지', face: 'boarding-pass', state: '세부까지 2시간', to: [123.98, 10.31], bend: [-70, 10], start: .26, end: .62, tag: [26, -10], small: [26, 4] },
  { name: '하은', face: 'breeze', state: '삿포로에 곧 도착', to: [141.35, 43.06], bend: [-30, -80], start: .35, end: .84, tag: [-190, -66], small: [-30, 34] },
].map(friend => {
  const [x0, y0] = project(incheon), [x1, y1] = project(friend.to);
  return { ...friend, goal: [x1, y1], path: `M${x0} ${y0}Q${(x0 + x1) / 2 + friend.bend[0]} ${(y0 + y1) / 2 + friend.bend[1]} ${x1} ${y1}` };
});

const stamps = [
  { place: '오사카', when: '2026.04.11', at: [136.4, 32.4], shape: 'round', tilt: -9, wide: false },
  { place: '타이베이', when: '2026.06.20', at: [122, 24.6], shape: 'oval', tilt: 6, wide: false },
  { place: '삿포로', when: '2026.02.07', at: [142, 43.1], shape: 'box', tilt: 5, wide: false },
  { place: '다낭', when: '2025.12.24', at: [108.4, 15.6], shape: 'round', tilt: -6, wide: true },
] as const;
const edges = {
  round: <><circle className="edge" r="63" strokeWidth="4" /><circle className="edge" r="54" strokeWidth="1.6" /></>,
  oval: <><ellipse className="edge" rx="82" ry="53" strokeWidth="4" /><ellipse className="edge" rx="73" ry="44.5" strokeWidth="1.6" /></>,
  box: <><rect className="edge" x="-69" y="-48" width="138" height="96" rx="5" strokeWidth="4" /><path className="edge" d="M-69 15H69" strokeWidth="1.6" /></>,
};
const PLANE = 'M18 0Q17-3 12-3L4-3-6-16-10-16-4-3-12-2-16-7-18-7-16 0-18 7-16 7-12 2-4 3-10 16-6 16 4 3 12 3Q17 3 18 0Z';
const TRIPS_FROM = .5;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function TravelStory() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const scene = section.firstElementChild as HTMLElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 800px)');
    const flights = [...section.querySelectorAll('.flight')].map(group => {
      const ahead = group.querySelector<SVGPathElement>('.ahead')!;
      return {
        ahead,
        length: ahead.getTotalLength(),
        flown: group.querySelector('.flown')!,
        plane: group.querySelector('.plane')!,
        label: group.querySelector('.label')!,
      };
    });
    const marks = [...section.querySelectorAll('.stamp')];
    const lines = [...section.querySelectorAll('li')];
    let frame = 0;

    function render() {
      frame = 0;
      const { top, bottom, height } = section.getBoundingClientRect();
      if (bottom < 0 || top > innerHeight) return;
      const travel = height - scene.offsetHeight;
      const still = reduced.matches || travel < 1;
      const progress = still ? 1 : clamp(-top / travel);
      const approach = still ? 1 : clamp((innerHeight - top) / (innerHeight + travel * TRIPS_FROM));
      flights.forEach(({ ahead, length, flown, plane, label }, index) => {
        const { start, end, tag, small } = friends[index];
        const distance = (start + (end - start) * approach) * length;
        const { x, y } = ahead.getPointAtLength(distance);
        const next = ahead.getPointAtLength(distance + 2);
        const [dx, dy] = compact.matches ? small : tag;
        flown.setAttribute('stroke-dasharray', `${distance} ${length}`);
        plane.setAttribute('transform', `translate(${x} ${y}) rotate(${Math.atan2(next.y - y, next.x - x) / RAD}) scale(${compact.matches ? 1.05 : .8})`);
        label.setAttribute('transform', `translate(${x + dx} ${y + dy})`);
      });
      const trips = progress >= TRIPS_FROM;
      scene.dataset.view = trips ? 'trips' : 'friends';
      // 정지 화면에서는 두 설명을 모두 또렷하게 둔다.
      lines.forEach((item, index) => item.toggleAttribute('data-on', still || trips === (index === 1)));
      marks.forEach((mark, index) => mark.toggleAttribute('data-on', progress >= TRIPS_FROM + .04 + index * .09));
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

  const [homeX, homeY] = project(incheon);
  return (
    <Story ref={ref} id="travel" aria-labelledby="travel-title">
      <div className="scene" data-view="friends">
        <svg className="map" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="인천에서 괌, 세부, 삿포로로 가는 친구들의 비행기와 오사카, 타이베이, 삿포로, 다낭 여행 도장을 보여주는 지도 예시">
          <defs>
            {/* 잉크가 고르게 묻지 않은 도장 자국 */}
            <filter id="stamp-ink" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency=".09 .12" numOctaves="3" seed="7" result="noise" />
              <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.9" result="wear" />
              <feComposite in="SourceGraphic" in2="wear" operator="in" />
            </filter>
          </defs>
          <image href={withBasePath('/assets/travel-map.svg')} x="-40" y="-560" width="1520" height="1500" />
          {friends.map(({ name, face, state, path, goal }) => (
            <g key={name} className="flight">
              <path className="ahead" d={path} />
              <path className="flown" d={path} strokeDasharray="0 9999" />
              <circle className="goal" cx={goal[0]} cy={goal[1]} r="4.5" fill="#fff" />
              <path className="plane" d={PLANE} fill="#fff" stroke="#0d469f" strokeWidth="5" paintOrder="stroke" transform={`translate(${homeX} ${homeY})`} />
              <g className="label">
                <g className="tag">
                  <image href={withBasePath(`/brand/${face}.webp`)} width="50" height="50" />
                  <text className="who halo" x="60" y="20">{name}</text>
                  <text className="where halo" x="60" y="43">{state}</text>
                </g>
              </g>
            </g>
          ))}
          <circle cx={homeX} cy={homeY} r="7" fill="#fff" />
          <text className="home halo" x={homeX - 14} y={homeY + 6} textAnchor="end">인천</text>
          {stamps.map(({ place, when, at, shape, tilt, wide }) => {
            const [x, y] = project(at);
            return (
              <g key={place} className={`stamp${wide ? ' wide' : ''}`} transform={`translate(${x} ${y}) rotate(${tilt})`}>
                <g>
                  <g filter="url(#stamp-ink)">{edges[shape]}</g>
                  <text className="name" y={shape === 'box' ? -8 : 4}>{place}</text>
                  <text className="when" y={shape === 'box' ? 36 : 27}>{when}</text>
                </g>
              </g>
            );
          })}
        </svg>
        <div className="copy landing-grid">
          <h2 id="travel-title">공항을 넘어,<br />여행까지.</h2>
          <ol>
            <li data-on=""><strong>친구는 지금 어디쯤일까</strong>친구의 비행기를 지도에서 함께 봐요.</li>
            <li><strong>같이 다녀온 곳</strong>여행이 끝나면 도장을 하나씩 남겨요.</li>
          </ol>
          <p className="soon">지금 준비하고 있는 기능이에요.</p>
        </div>
      </div>
    </Story>
  );
}
